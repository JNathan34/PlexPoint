// 256-bit random token, base64url without padding. No email or account identifier in the URL.
const TOKEN = /^[A-Za-z0-9_-]{43}$/;
const PATH = '/api/newsletter/unsubscribe';
const OPTION = 'List-Unsubscribe';

export async function hashNewsletterToken(token) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

function page(title, content, status = 200, extra = {}) {
  const preview = title === 'Unsubscribe preview' || title === 'Preview complete';
  const isSuccess = title === 'Preview complete' || title === 'Unsubscribe request processed';
  const symbol = isSuccess
    ? '<path d="m5 12 4 4L19 6"/>'
    : '<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m5 7 7 5 7-5"/>';
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><title>${title} | PlexPoint</title>
<style>
:root{color-scheme:dark;--bg:#101218;--card:#1a1e27;--text:#f5f6f9;--sub:#bac2cf;--line:#ffffff21;--accent:#ffb266}
*{box-sizing:border-box}
body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px 16px;color:var(--text);font:16px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:radial-gradient(ellipse at 50% -12%,#3a2c24 0,transparent 48%),var(--bg)}
main{width:min(100%,520px);padding:clamp(23px,5vw,42px);background:linear-gradient(145deg,#242731,var(--card) 60%);border:1px solid var(--line);border-radius:24px;box-shadow:0 22px 70px #0004}
.brand{display:flex;align-items:center;gap:10px;margin:0 0 24px;color:var(--text);font-size:15px;font-weight:750;letter-spacing:-.02em}
.brand-mark{width:10px;height:10px;background:var(--accent);border-radius:3px;transform:rotate(-12deg);box-shadow:0 0 17px #ffb26640}
.eyebrow{margin:0 0 8px;color:var(--accent);text-transform:uppercase;font-weight:750;font-size:11px;letter-spacing:.16em}
.symbol{width:48px;height:48px;margin:0 0 17px;display:grid;place-items:center;border:1px solid #ffb26645;border-radius:14px;color:var(--accent);background:#ffb26613}
.symbol svg{width:24px;height:24px}
h1{margin:0 0 12px;font-size:clamp(27px,6vw,38px);line-height:1.12;letter-spacing:-.045em;text-wrap:balance}
.copy p{margin:0 0 16px;color:var(--sub)}
.copy p:last-child{margin-bottom:0}
form{margin:23px 0 0}
button{min-height:46px;border:1px solid transparent;border-radius:12px;padding:10px 17px;background:var(--accent);color:#25170b;font:inherit;font-weight:750;cursor:pointer}
button:hover{background:#ffc88e}
footer{margin-top:26px;padding-top:15px;border-top:1px solid var(--line);font-size:14px}
footer a{display:inline-block;padding:4px 0;color:var(--sub);text-decoration:none}
footer a:hover{color:var(--text);text-decoration:underline}
a:focus-visible,button:focus-visible{outline:3px solid #f9f4ed;outline-offset:4px}
@media(max-width:420px){body{place-items:start center;padding-top:26px}main{border-radius:18px}button{width:100%}}
</style></head>
<body><main aria-labelledby="page-title">
<div class="brand"><span class="brand-mark" aria-hidden="true"></span>PlexPoint Weekly</div>
<div class="symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${symbol}</svg></div>
<p class="eyebrow">${preview ? 'Preview · no changes' : 'Email preferences'}</p>
<h1 id="page-title">${title}</h1><div class="copy">${content}</div>
<footer><a href="/">← Back to PlexPoint</a></footer></main></body></html>`, {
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
      return page('Preview complete', '<p>This was a demo. No subscription or preferences were changed.</p>');
    }
    const response = page('Unsubscribe preview', `<p>Try the unsubscribe button below. This preview won’t change any subscriptions or account settings.</p><form method="post" action="${PATH}?preview=1"><button type="submit">Try unsubscribe</button></form>`);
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
  return page('Unsubscribe request processed', '<p>If this link was linked to an active subscription, you’ll no longer receive PlexPoint Weekly. Your membership is unchanged.</p>');
}
