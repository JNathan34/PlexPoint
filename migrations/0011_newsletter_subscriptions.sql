-- No existing PlexPoint account is enrolled. No addresses are seeded.
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  email TEXT COLLATE NOCASE PRIMARY KEY NOT NULL,
  unsubscribe_token_hash TEXT NOT NULL UNIQUE CHECK (length(unsubscribe_token_hash) = 64),
  subscribed_at INTEGER NOT NULL,
  unsubscribed_at INTEGER CHECK (unsubscribed_at IS NULL OR unsubscribed_at >= subscribed_at)
) STRICT;
