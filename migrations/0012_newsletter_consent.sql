-- Mail-confirmed, explicit consent only. No rows are copied from users.
CREATE TABLE IF NOT EXISTS newsletter_consent (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  email TEXT NOT NULL COLLATE NOCASE,
  nonce TEXT NOT NULL UNIQUE CHECK (length(nonce) = 64),
  consent_version INTEGER NOT NULL CHECK (consent_version >= 1),
  requested_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL CHECK (expires_at > requested_at),
  confirmed_at INTEGER,
  confirmation_id TEXT UNIQUE,
  CHECK ((confirmed_at IS NULL AND confirmation_id IS NULL)
      OR (confirmed_at IS NOT NULL AND confirmation_id IS NOT NULL))
) STRICT;
