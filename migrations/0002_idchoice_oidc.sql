-- Add IDCHOICE OIDC account-linking support.
ALTER TABLE mt_members ADD COLUMN idchoice_sub TEXT;
ALTER TABLE mt_members ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0;
CREATE UNIQUE INDEX IF NOT EXISTS idx_mt_members_idchoice_sub
  ON mt_members(idchoice_sub) WHERE idchoice_sub IS NOT NULL;
CREATE TABLE IF NOT EXISTS mt_oauth_transactions (
  state_hash TEXT PRIMARY KEY,
  nonce TEXT NOT NULL,
  code_verifier TEXT NOT NULL,
  browser_binding_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  consumed_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_mt_oauth_transactions_expiry
  ON mt_oauth_transactions(expires_at);
