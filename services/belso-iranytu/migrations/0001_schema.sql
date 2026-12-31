CREATE TABLE IF NOT EXISTS assessments (id TEXT PRIMARY KEY, provider_id TEXT UNIQUE, capture_id TEXT UNIQUE, data TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 0, expires_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS assessments_expiry ON assessments(expires_at);
CREATE TABLE IF NOT EXISTS request_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS webhook_events (id TEXT PRIMARY KEY, created_at INTEGER NOT NULL);
