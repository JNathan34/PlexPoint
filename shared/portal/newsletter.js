// 256-bit random token, base64url without padding. No email or account identifier in the URL.
const TOKEN = /^[A-Za-z0-9_-]{43}$/;
const PATH = '/api/newsletter/unsubscribe';
const OPTION = 'List-Unsubscribe';

export async function hashNewsletterToken(token) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

function page(title, content, status = 200, extra = {}) {
  return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><html lang="en"><title>${title} | PlexPoint</title><style>html{color-scheme:light dark}body{font:16px/1.55 system-ui;margin:0;padding:32px;color:CanvasText;background:Canvas}main{max-width:480px;margin:10vh auto;padding:28px;border:1px solid GrayText;border-radius:18px}small{display:block;font-weight:700;text-transform:uppercase;letter-spacing:.14em}h1{line-height:1.18}button{border:0;border-radius:10px;font:inherit;font-weight:700;padding:12px 16px;background:#ffc183;color:#23190f;cursor:pointer}a{color:LinkText}</style><main><small>PlexPoint Weekly</small><h1>${title}</h1>${content}</main></html>`, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, private',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      ...extra,
    },
  });
}

export async function unsubscribeResponse(request, env) {
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) {
    return page('Method not allowed', '', 405, { Allow: 'GET, HEAD, POST' });
  }
  const params = new URL(request.url).searchParams;
  // An explicit design preview never reads or updates a subscription.
  // Do not accept a real token and the preview flag together.
  if (params.has('preview')) {
    if (params.getAll('preview').length !== 1 || params.get('preview') !== '1' || params.has('t')) {
      return page('This preview link isn’t valid', '', 400);
    }
    if (request.method === 'POST') {
      return page('Preview complete', '<p>This was a demo. You haven’t been unsubscribed or enrolled, and no preferences were changed.</p><a href="/">Back to PlexPoint</a>');
    }
    const response = page('Unsubscribe preview', `<p>This shows how an unsubscribe link works. No newsletter subscription is linked to this preview.</p><form method="post" action="${PATH}?preview=1"><button type="submit">Try unsubscribe</button></form>`);
    if (request.method === 'HEAD') return new Response(null, { status: response.status, headers: response.headers });
    return response;
  }
  const token = params.get('t') ?? '';
  if (params.getAll('t').length !== 1 || !TOKEN.test(token)) {
    return page('This link isn’t valid', '<p>Use the Unsubscribe link from your PlexPoint Weekly email.</p>', 400);
  }
  // A fetch, preview crawler or email security scanner never changes a preference.
  if (request.method === 'GET' || request.method === 'HEAD') {
    const response = page('Unsubscribe from PlexPoint Weekly?', `<p>This only stops the weekly newsletter. Your Plex account and membership won’t change.</p><form method="post" action="${PATH}?t=${token}"><input type="hidden" name="${OPTION}" value="One-Click"><button type="submit">Unsubscribe</button></form>`);
    if (request.method === 'HEAD') return new Response(null, { status: response.status, headers: response.headers });
    return response;
  }
  if (!/^(application\/x-www-form-urlencoded|multipart\/form-data)(?:;|$)/i.test(request.headers.get('content-type') || '')) {
    return page('Invalid request', '<p>Please use the button in the email.</p>', 400);
  }
  const reader = request.body?.getReader();
  if (!reader) return page('Invalid request', '', 400);
  let size = 0;
  const chunks = [];
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 4096) {
      await reader.cancel();
      return page('Request too large', '', 413);
    }
    chunks.push(value);
  }
  let form;
  try {
    form = await new Response(new Blob(chunks), {
      headers: { 'content-type': request.headers.get('content-type') },
    }).formData();
  } catch { return page('Invalid request', '', 400); }
  if (form.getAll(OPTION).length !== 1 || form.get(OPTION) !== 'One-Click') {
    return page('Invalid request', '<p>Please use the button in the email.</p>', 400);
  }
  try {
    const hash = await hashNewsletterToken(token);
    await env.PORTAL_DB.prepare(
      'UPDATE newsletter_subscriptions SET unsubscribed_at = MAX(subscribed_at, ?1) WHERE unsubscribe_token_hash = ?2 AND unsubscribed_at IS NULL',
    ).bind(Date.now(), hash).run();
  } catch {
    return page('Couldn’t update your preference', '<p>Please try the link again later. We can’t confirm that you’ve been unsubscribed.</p>', 503);
  }
  // Same response for repeated submissions and unknown tokens, to avoid confirmation probes.
  return page('Unsubscribe request processed', '<p>If this link belongs to an active subscription, it has been removed from PlexPoint Weekly. Your membership is unchanged.</p><a href="/">Back to PlexPoint</a>');
}
