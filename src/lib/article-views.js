"server-only";

import { batchD1, queryD1 } from "@/lib/cloudflare-d1";

const countExpression = `
  b.view_count + (
    SELECT COUNT(*)
    FROM article_view_events AS e
    WHERE e.slug = b.slug AND e.viewed_at >= b.cutover_at
  )
`;

export async function getArticleViewCounts(slugs) {
  const uniqueSlugs = [...new Set(slugs)];
  if (!uniqueSlugs.length) return {};

  const placeholders = uniqueSlugs.map(() => "?").join(", ");
  const result = await queryD1(
    `SELECT b.slug, ${countExpression} AS view_count
     FROM article_view_baselines AS b
     WHERE b.slug IN (${placeholders})`,
    uniqueSlugs,
  );

  const counts = Object.fromEntries(uniqueSlugs.map((slug) => [slug, 0]));
  for (const row of result.results ?? []) {
    counts[row.slug] = Number(row.view_count ?? 0);
  }
  return counts;
}

export async function recordArticleView(slug, eventId) {
  const now = new Date().toISOString();
  const results = await batchD1([
    {
      sql: `INSERT OR IGNORE INTO article_view_baselines
        (slug, view_count, source, cutover_at) VALUES (?, 0, 'runtime', '1970-01-01T00:00:00.000Z')`,
      params: [slug],
    },
    {
      sql: "INSERT OR IGNORE INTO article_view_events (event_id, slug, viewed_at) VALUES (?, ?, ?)",
      params: [eventId, slug, now],
    },
    {
      sql: `SELECT ${countExpression} AS view_count
            FROM article_view_baselines AS b WHERE b.slug = ?`,
      params: [slug],
    },
  ]);

  return Number(results[2]?.results?.[0]?.view_count ?? 0);
}
