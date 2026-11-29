CREATE TABLE IF NOT EXISTS article_view_baselines (
  slug TEXT PRIMARY KEY,
  view_count INTEGER NOT NULL DEFAULT 0 CHECK (view_count >= 0),
  source TEXT NOT NULL,
  source_window_start TEXT,
  cutover_at TEXT NOT NULL,
  imported_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS article_view_events (
  event_id TEXT PRIMARY KEY,
  slug TEXT NOT NULL,
  viewed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_article_view_events_slug_viewed_at
  ON article_view_events (slug, viewed_at);

-- Baselines from the latest checked-in Cloudflare Web Analytics snapshot.
-- The import script can replace these with a fresher per-article baseline at
-- rollout. Events at or after that import's cutover remain additive, so an
-- import and a retry cannot double-count the same request window.
INSERT OR IGNORE INTO article_view_baselines
  (slug, view_count, source, source_window_start, cutover_at)
VALUES
  ('zero-build-deployments-with-dokploy', 690, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('whatsapp-setup-guide-part-1', 430, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('sync-obsidian-notes-with-syncthing', 410, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('whatsapp-setup-guide-part-2', 390, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('production-graph-rag-22000-multilingual-pdfs', 380, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('tracking-unique-visitors', 280, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('how-i-built-nextjs-blog', 270, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('free-custom-email-domain', 220, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('every-developer-should-set-up-their-terminal-like-this', 0, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('keep-your-mac-awake-while-ai-agents-code', 0, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('mac-apps-for-developers-and-ai-workflows', 0, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('reclaim-mac-storage-and-battery-mole-aldente', 0, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('stop-paying-for-github-actions-self-host-woodpecker-ci', 0, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z'),
  ('underrated-mac-utilities-that-fix-macos-defaults', 0, 'cloudflare-http-requests-snapshot', '2026-10-28T07:37:56.138Z', '2026-11-27T07:37:56.138Z');
