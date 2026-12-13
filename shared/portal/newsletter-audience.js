import { AuthError, readBody, reply as authReply, sessionUser, randomHex, digest, isAdminEmail, ADMIN_EMAIL } from './auth.js';
import { hashNewsletterToken } from './newsletter.js';

const CONSENT_VERSION = 1;
const CHALLENGE_TTL = 48 * 60 * 60 * 1000;
const HEX = /^[0-9a-f]{64}$/;
const TOKEN = /^[A-Za-z0-9_-]{43}$/;
const EMAIL = /^[^\s@\x00-\x1f\x7f]+@[^\s@\x00-\x1f\x7f]+\.[^\s@\x00-\x1f\x7f]+$/;
const ROOT = '/api/newsletter/';
const encoder = new TextEncoder();

function endpointError(status, msg) { return new AuthError(status, msg); }
function json(data, status = 200, headers = {}) {
  return authReply(data, status, { 'Cache-Control': 'no-store, private', 'Referrer-Policy': 'no-referrer', ...headers });
}
function secureEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0; for (let n = 0; n < a.length; n++) diff |= a.charCodeAt(n) ^ b.charCodeAt(n);
  return diff === 0;
}
function keysReady(env) {
  return HEX.test(env.NEWSLETTER_TOKEN_KEY ?? '') && HEX.test(env.NEWSLETTER_AUDIENCE_TOKEN ?? '') &&
    env.NEWSLETTER_TOKEN_KEY !== env.NEWSLETTER_AUDIENCE_TOKEN;
}
function publicEnrollment(env) { return env.NEWSLETTER_SIGNUP_ENABLED === 'true' && keysReady(env); }
function pilotOnly(env) { return env.NEWSLETTER_PILOT_ENABLED === 'true' && !publicEnrollment(env) && keysReady(env); }
function canEnroll(env, email) { return publicEnrollment(env) || (pilotOnly(env) && isAdminEmail(email)); }
function isEligibleEmail(email) { return typeof email === 'string' && email.length <= 254 && EMAIL.test(email); }

async function signedToken(env, type, row) {
  if (!HEX.test(env.NEWSLETTER_TOKEN_KEY ?? '')) throw endpointError(503, 'Newsletter is not configured.');
  const key = await crypto.subtle.importKey('raw', Uint8Array.from(env.NEWSLETTER_TOKEN_KEY.match(/../g), x => parseInt(x, 16)),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const payload = JSON.stringify([type, row.user_id, row.email, row.nonce, row.requested_at]);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(payload)));
  return btoa(String.fromCharCode(...mac)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}
function confirmPage(title, copy, body = '', status = 200) {
  // Only trusted literals and regex-validated ASCII link parts are interpolated.
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | PlexPoint</title><style>html{color-scheme:light dark}body{font:16px system-ui;line-height:1.5;padding:2rem}main{max-width:32rem;margin:10vh auto;border:1px solid GrayText;border-radius:1rem;padding:1.5rem}button{font:inherit;padding:.65rem 1rem;background:#ffc183;color:#261609;border:0;border-radius:.5rem;cursor:pointer}</style><main><small>PLEXPOINT WEEKLY</small><h1>${title}</h1><p>${copy}</p>${body}<p><a href="/account/">Back to My PlexPoint</a></p></main></html>`, {
    status, headers: {
      'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, private', 'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
}

const CONSENT = ` FROM newsletter_consent n JOIN users u ON u.id=n.user_id
  AND lower(u.email)=n.email AND u.account_status='enabled' `;
const ACTIVE = CONSENT + ` JOIN newsletter_subscriptions s ON s.email=n.email
  AND s.subscribed_at=n.confirmed_at AND s.unsubscribed_at IS NULL `;
const ROWS = 'SELECT n.user_id,n.email,n.nonce,n.requested_at,n.expires_at';

async function preferences(request, env, db, now) {
  const user = await sessionUser(db, request, now);
  if (!user || !isEligibleEmail(user.email)) throw endpointError(401, 'Sign in to your PlexPoint account.');
  const email = user.email.toLowerCase();
  const state = async () => {
    const current = await db.prepare(`SELECT n.requested_at,n.expires_at,n.confirmed_at,s.unsubscribed_at
      FROM newsletter_consent n LEFT JOIN newsletter_subscriptions s ON s.email=n.email AND s.subscribed_at=n.confirmed_at
      WHERE n.user_id=? AND n.email=?`).bind(user.id,email).first();
    const active = current?.confirmed_at != null && current.unsubscribed_at === null &&
      !!(await db.prepare('SELECT 1' + ACTIVE + ' WHERE n.user_id=?').bind(user.id).first());
    const pending = current?.confirmed_at === null && current.expires_at > now;
    return json({ status: active ? 'subscribed' : pending ? 'pending' : 'off', canSubscribe: canEnroll(env,email) });
  };
  if (request.method === 'GET') return state();
  if (request.method !== 'POST') return json({message:'Method not allowed.'}, 405, { Allow:'GET, POST' });
  const body = await readBody(request);
  if (body.action === 'unsubscribe') {
    // Also cancel an unconfirmed request; it cannot later silently re-enrol.
    await db.batch([
      db.prepare(`UPDATE newsletter_subscriptions SET unsubscribed_at=MAX(subscribed_at,?)
        WHERE unsubscribed_at IS NULL AND email IN (SELECT email FROM newsletter_consent WHERE user_id=? AND confirmed_at IS NOT NULL)`).bind(now,user.id),
      db.prepare('DELETE FROM newsletter_consent WHERE user_id=? AND confirmed_at IS NULL').bind(user.id),
    ]);
    return state();
  }
  if (body.action !== 'subscribe' || body.consent !== true || Object.keys(body).some(k=>!['action','consent'].includes(k))) {
    throw endpointError(400, 'Explicitly agree to receive PlexPoint Weekly.');
  }
  if (!canEnroll(env,email)) throw endpointError(503, 'Newsletter sign-ups are not open yet.');
  await db.prepare(`INSERT INTO newsletter_consent(user_id,email,nonce,consent_version,requested_at,expires_at)
    SELECT id,lower(email),?,?,?,? FROM users WHERE id=? AND lower(email)=? AND account_status='enabled'
    ON CONFLICT(user_id) DO UPDATE SET email=excluded.email,nonce=excluded.nonce,consent_version=excluded.consent_version,
      requested_at=excluded.requested_at,expires_at=excluded.expires_at,confirmed_at=NULL,confirmation_id=NULL
    WHERE (newsletter_consent.confirmed_at IS NULL AND (newsletter_consent.expires_at<=excluded.requested_at OR newsletter_consent.email<>excluded.email))
      OR (newsletter_consent.confirmed_at IS NOT NULL AND NOT EXISTS (SELECT 1 FROM newsletter_subscriptions s
        WHERE s.email=excluded.email AND s.subscribed_at=newsletter_consent.confirmed_at AND s.unsubscribed_at IS NULL))
    `).bind(randomHex(32),CONSENT_VERSION,now,now+CHALLENGE_TTL,user.id,email).run();
  return state();
}

async function confirmation(request, env, db, now) {
  if (request.method !== 'GET' && request.method !== 'POST') return json({ message:'Method not allowed.' },405,{ Allow:'GET, POST' });
  const url = new URL(request.url);
  const nonce = url.searchParams.get('r') ?? '', token = url.searchParams.get('t') ?? '';
  const unavailable = () => confirmPage('This confirmation link is no longer valid','Sign in to My PlexPoint to make a new request.', '', 400);
  if (!HEX.test(nonce) || !TOKEN.test(token) || url.searchParams.getAll('r').length !== 1 || url.searchParams.getAll('t').length !== 1) return unavailable();
  if (!publicEnrollment(env) && !pilotOnly(env)) return confirmPage('Newsletter sign-ups are paused','No subscription was changed.', '', 503);
  if (request.method === 'GET') return confirmPage('Confirm PlexPoint Weekly','Subscribe to the weekly email about new films and shows. You can unsubscribe at any time.',
    `<form action="${ROOT}confirm?r=${nonce}&amp;t=${token}" method="post"><button type="submit">Confirm subscription</button></form>`);
  if (request.headers.get('Origin') !== url.origin || request.headers.get('Sec-Fetch-Site') === 'cross-site') return unavailable();
  const row = await db.prepare(ROWS + CONSENT + ' WHERE n.nonce=? AND n.confirmed_at IS NULL AND n.expires_at>?').bind(nonce,now).first();
  if (!row || !canEnroll(env,row.email) || !secureEqual(await signedToken(env,'confirm',row),token)) return unavailable();
  const confirmationId = randomHex(32);
  const unsubscribeHash = await hashNewsletterToken(await signedToken(env,'unsubscribe',row));
  const results = await db.batch([
    db.prepare(`UPDATE newsletter_consent SET confirmed_at=?,confirmation_id=?
      WHERE nonce=? AND confirmed_at IS NULL AND expires_at>? AND EXISTS
       (SELECT 1 FROM users u WHERE u.id=newsletter_consent.user_id AND lower(u.email)=newsletter_consent.email AND u.account_status='enabled')`).bind(now,confirmationId,nonce,now),
    db.prepare(`INSERT INTO newsletter_subscriptions(email,unsubscribe_token_hash,subscribed_at,unsubscribed_at)
      SELECT email,?,confirmed_at,NULL FROM newsletter_consent WHERE confirmation_id=?
      ON CONFLICT(email) DO UPDATE SET unsubscribe_token_hash=excluded.unsubscribe_token_hash,
        subscribed_at=excluded.subscribed_at,unsubscribed_at=NULL`).bind(unsubscribeHash,confirmationId),
  ]);
  if (!results[1]?.meta?.changes) return unavailable();
  return confirmPage('Subscription confirmed','You’re subscribed to PlexPoint Weekly. A separate rollout switch controls when weekly emails begin.');
}

async function audience(request, env, db, now) {
  const secret = env.NEWSLETTER_AUDIENCE_TOKEN ?? '';
  const provided = (request.headers.get('Authorization') ?? '').match(/^Bearer ([0-9a-f]{64})$/)?.[1] ?? '';
  if (!HEX.test(secret) || !HEX.test(env.NEWSLETTER_TOKEN_KEY ?? '') || secret === env.NEWSLETTER_TOKEN_KEY) {
    throw endpointError(503,'Newsletter audience export is not configured.');
  }
  if (!provided || !secureEqual(await digest(provided), await digest(secret))) throw endpointError(401,'Valid sender credentials are required.');
  const url = new URL(request.url);
  const kind = url.searchParams.get('kind') ?? 'weekly';
  const after = url.searchParams.get('after') ?? '';
  const only = url.searchParams.get('id') ?? '';
  if (!['weekly','verification'].includes(kind) || (after && !HEX.test(after)) || (only && !HEX.test(only)) || (only && after)) {
    throw endpointError(400,'Invalid audience query.');
  }
  const verification = kind === 'verification';
  const scoped = pilotOnly(env);
  if (verification && !publicEnrollment(env) && !scoped) return json({ recipients:[], next:null });
  const comparator = only ? 'n.nonce=?' : 'n.nonce>?';
  const sql = ROWS + (verification ? '' : ',s.unsubscribe_token_hash') + (verification ? CONSENT : ACTIVE) +
    ' WHERE ' + comparator + (verification ? ' AND n.confirmed_at IS NULL AND n.expires_at>?' : ' AND n.confirmed_at IS NOT NULL') +
    (scoped ? ' AND n.email=?' : '') + ' ORDER BY n.nonce LIMIT 101';
  const rows = (await db.prepare(sql).bind(only || after,...(verification ? [now] : []),...(scoped ? [ADMIN_EMAIL] : [])).all()).results;
  const recipients = await Promise.all(rows.slice(0,100).map(async row => {
    const type = verification ? 'confirm' : 'unsubscribe';
    const token = await signedToken(env,type,row);
    // Fail closed on key loss/rotation rather than exporting broken opt-out links.
    if (!verification && !secureEqual(await hashNewsletterToken(token), row.unsubscribe_token_hash)) {
      throw endpointError(503,'A newsletter token could not be verified.');
    }
    if (!isEligibleEmail(row.email)) throw endpointError(503,'A newsletter address is invalid.');
    const link = 'https://plexpoint.uk' + ROOT + type + '?' + (verification ? 'r='+row.nonce+'&' : '') + 't=' + token;
    return verification ? { id:row.nonce,email:row.email,expiresAt:row.expires_at,confirmationUrl:link }
      : { id:row.nonce,email:row.email,unsubscribeUrl:link };
  }));
  return json({ recipients,next:rows.length>100 ? rows[99].nonce : null });
}

export async function newsletterAudienceResponse(request, env, action, now = Date.now()) {
  try {
    const url = new URL(request.url);
    if (url.protocol !== 'https:' && !['localhost','127.0.0.1'].includes(url.hostname)) throw endpointError(400,'Newsletter access requires HTTPS.');
    if (!env.PORTAL_DB) throw endpointError(503,'Newsletter is not configured.');
    const db = env.PORTAL_DB;
    if (action === 'preferences') return await preferences(request,env,db,now);
    if (action === 'confirm') return await confirmation(request,env,db,now);
    if (!['audience','summary'].includes(action)) throw endpointError(404,'Not found.');
    if (request.method !== 'GET') return json({message:'Method not allowed.'},405,{Allow:'GET'});
    if (action === 'audience') return await audience(request,env,db,now);
    if (request.headers.get('X-PlexPoint-Manager-Session') || request.headers.get('Sec-Fetch-Site') === 'cross-site' ||
        (request.headers.get('Origin') && request.headers.get('Origin') !== url.origin)) throw endpointError(403,'Administrator access is required.');
    const user = await sessionUser(db,request,now);
    if (!user || !isAdminEmail(user.email)) throw endpointError(403,'Administrator access is required.');
    const result = await db.batch([
      db.prepare('SELECT COUNT(*) AS count' + ACTIVE + ' WHERE n.confirmed_at IS NOT NULL'),
      db.prepare('SELECT COUNT(*) AS count' + CONSENT + ' WHERE n.confirmed_at IS NULL AND n.expires_at>?').bind(now),
    ]);
    return json({ active: result[0].results[0].count, pending: result[1].results[0].count,
      enrollmentOpen:publicEnrollment(env) });
  } catch (e) {
    if (e instanceof AuthError) return json({message:e.message},e.status);
    return json({ message:'Newsletter preferences are unavailable.' },503);
  }
}
