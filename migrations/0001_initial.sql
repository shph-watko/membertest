-- MemberTest isolated schema.
-- Existing database membertest contains legacy application tables.
-- All MemberTest tables use the mt_ prefix to avoid modifying those tables.

CREATE TABLE IF NOT EXISTS mt_members (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  membership_status TEXT NOT NULL DEFAULT 'registered',
  accepted_privacy_at TEXT NOT NULL,
  privacy_version TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS mt_identity_requests (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES mt_members(id) ON DELETE CASCADE,
  idchoice_request_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL,
  missing_fields_count INTEGER NOT NULL DEFAULT 0,
  purpose TEXT NOT NULL,
  requested_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  consent_id TEXT,
  encrypted_fields TEXT,
  data_received_at TEXT,
  last_checked_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS mt_sessions (
  token_hash TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES mt_members(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_mt_identity_requests_member_requested
  ON mt_identity_requests(member_id, requested_at DESC);

CREATE INDEX IF NOT EXISTS idx_mt_sessions_member
  ON mt_sessions(member_id);
