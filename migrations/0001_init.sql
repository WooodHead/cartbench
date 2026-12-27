-- CartBench 90 天可撤回只读弃单挽回简报表及查询索引
CREATE TABLE IF NOT EXISTS cartbench_shares (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  team_label TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_cartbench_shares_owner_created ON cartbench_shares (owner_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cartbench_shares_id_owner ON cartbench_shares (id, owner_hash);
