# PlexPoint Weekly: unsubscribe operations

The newsletter remains **off**. Adding or deploying this code neither subscribes anyone nor starts a send. There is deliberately no public subscription endpoint and no migration that copies existing Plex accounts, customers or contacts. The dedicated preference table is unrelated to membership and billing. Only keep opt-in evidence for this specific mailing.

## Deploy and verify

1. Confirm the production Cloudflare Pages project uses the repo root and production `PORTAL_DB` binding. Apply **only** migration `0011_newsletter_subscriptions.sql` to `plexpoint-portal`. The single create-if-absent statement is additive and idempotent; the production copy was applied via the authorised D1 console and verified empty on 13 Dec 2026.
2. Run `node --test tests/portal-newsletter.test.mjs` and `npm run build` from the repo root. Commit the route, shared code, test, migration and the generated root `_worker.js` to the same reviewed change. Do not copy an unrelated generated worker from another checkout.
3. Verify the no-enrolment demo at `/api/newsletter/unsubscribe?preview=1`: the email link shows a labelled preview and the confirmation changes nothing. Use this exact preview link rather than a fake subscription token for internal proofs. A preview flag with a recipient token is rejected. No live table write occurs in preview mode.

## Before enabling any future sender

- Use a consent-aware delivery tool. Use only then-current opted-in rows: `SELECT email FROM newsletter_subscriptions WHERE unsubscribed_at IS NULL`. Recheck immediately before each send; fail closed on a missing or unavailable store. Do **not** send to a static Tautulli recipient list or resurrect a suppressed email by bulk import. Tautulli may generate HTML or provide statistics while its outbound schedule stays disabled.
- Upon a verified, explicit opt-in, create an opaque 32-byte CSPRNG token encoded base64url with no padding (43 characters), e.g. Node `randomBytes(32).toString('base64url')`. Save only the SHA-256 hex digest alongside the normalized email and opt-in timestamp; do not commit, log or share plaintext tokens. Keep a token only in an isolated, access-controlled sender store if it must be reused, or issue a new token per subscription only as part of a separately reviewed opt-in process. Do not rotate tokens each week and break previous emails.
- Give each recipient their own `https://plexpoint.uk/api/newsletter/unsubscribe?t=<opaque-token>` link. Never build a token from an email address. The visible email button opens a confirmation page; only POST processes an opt-out. Opt-outs are idempotent and never modify Plex access. On explicit verified re-subscription, issue a new token and retain the consent record.
- For mailbox-native one-click, have the future provider emit and DKIM-cover `List-Unsubscribe` with the individual's HTTPS URL and `List-Unsubscribe-Post: List-Unsubscribe=One-Click` as specified by [RFC 8058](https://www.rfc-editor.org/rfc/rfc8058.html). This is separate from the visible footer and is not claimed configured in the one-off Gmail demo.
