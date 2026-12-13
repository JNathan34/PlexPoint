import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { hashNewsletterToken, unsubscribeResponse } from '../shared/portal/newsletter.js';

test('only POST edits the opted-in newsletter audience; no membership data is touched', async () => {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0011_newsletter_subscriptions.sql', import.meta.url), 'utf8'));
  const env = { PORTAL_DB: { prepare: sql => ({ bind: (...values) => ({
    run: () => db.prepare(sql).run(Object.fromEntries(values.map((x, i) => [String(i + 1), x]))),
  }) }) } };
  const token = 'b'.repeat(43);
  const hash = await hashNewsletterToken(token);
  const other = await hashNewsletterToken('a'.repeat(43));
  const insert = db.prepare('INSERT INTO newsletter_subscriptions VALUES (?, ?, ?, NULL)');
  insert.run('preview@example.test', hash, 1);
  insert.run('another@example.test', other, 1);
  const url = 'https://plexpoint.example/api/newsletter/unsubscribe?t=' + token;
  const active = () => db.prepare('SELECT email FROM newsletter_subscriptions WHERE unsubscribed_at IS NULL ORDER BY email').all().map(r => r.email);
  const get = await unsubscribeResponse(new Request(url), env);
  assert.equal(get.status, 200);
  assert.match(await get.text(), /form method="post"/);
  assert.equal(get.headers.get('Referrer-Policy'), 'no-referrer');
  const head = await unsubscribeResponse(new Request(url, { method: 'HEAD' }), env);
  assert.equal(await head.text(), '');
  assert.deepEqual(active(), ['another@example.test', 'preview@example.test']);
  const post = (href, form, binding = env) => unsubscribeResponse(new Request(href, {
    method: 'POST', body: form,
  }), binding);
  assert.equal((await post(url, new URLSearchParams({ nope: 'One-Click' }))).status, 400);
  assert.equal((await post(url + '&t=' + token, new URLSearchParams({ 'List-Unsubscribe': 'One-Click' }))).status, 400);
  assert.deepEqual(active(), ['another@example.test', 'preview@example.test']);
  assert.equal((await post(url, new URLSearchParams({ 'List-Unsubscribe': 'One-Click' }), {})).status, 503);
  let form = new FormData();
  form.set('List-Unsubscribe', 'One-Click');
  const result = await post(url, form);
  assert.equal(result.status, 200, await result.text());
  const stamp = () => db.prepare('SELECT unsubscribed_at FROM newsletter_subscriptions WHERE email = ?').get('preview@example.test').unsubscribed_at;
  assert.ok(stamp() > 1);
  let first = stamp();
  assert.deepEqual(active(), ['another@example.test']);
  assert.equal((await post(url, new URLSearchParams({ 'List-Unsubscribe': 'One-Click' }))).status, 200);
  assert.equal(stamp(), first);
  assert.equal((await post(url, new URLSearchParams({ 'List-Unsubscribe': 'x'.repeat(5000) }))).status, 413);
  assert.equal((await post(url.replace(token, 'z'.repeat(43)), form)).status, 200);
  assert.deepEqual(active(), ['another@example.test']);
});

test('the safe preview works with no database and cannot edit or enrol anyone', async () => {
  const url = 'https://plexpoint.example/api/newsletter/unsubscribe?preview=1';
  const forbidD1 = { get PORTAL_DB() { throw Error('Preview must not access D1'); } };
  const get = await unsubscribeResponse(new Request(url), forbidD1);
  assert.equal(get.status, 200);
  const html = await get.text();
  assert.match(html, /<main aria-labelledby="page-title">/);
  assert.match(html, /Preview · no changes/);
  assert.match(html, /won’t change any subscriptions or account settings/);
  assert.match(html, /<button type="submit">Try unsubscribe<\/button>/);
  assert.match(html, /href="\/">← Back to PlexPoint/);
  assert.match(get.headers.get('content-security-policy'), /form-action 'self'/);
  const post = await unsubscribeResponse(new Request(url, { method: 'POST' }), forbidD1);
  assert.equal(post.status, 200);
  assert.match(await post.text(), /No subscription or preferences were changed/);
  assert.equal((await unsubscribeResponse(new Request(url + '&t=' + 'a'.repeat(43)), forbidD1)).status, 400);
  assert.equal((await unsubscribeResponse(new Request(url + '&preview=1'), forbidD1)).status, 400);
});
