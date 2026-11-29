import fs from "node:fs/promises";
import path from "node:path";

const GRAPHQL_URL = "https://api.cloudflare.com/client/v4/graphql";
const D1_API_URL = "https://api.cloudflare.com/client/v4";
const DEFAULT_ZONE_ID = "392b18ac72b7006984d7f9931fd31a04";
const HOST = process.env.ARTICLE_VIEWS_HOST || "falakgala.dev";
const WINDOW_DAYS = 30;
const DAY_MS = 86_400_000;
const apply = process.argv.includes("--apply");

const QUERY = `
  query ($zoneTag: string!, $filter: ZoneHttpRequestsAdaptiveGroupsFilter_InputObject!) {
    viewer {
      zones(filter: { zoneTag: $zoneTag }) {
        views: httpRequestsAdaptiveGroups(limit: 1, filter: $filter) { count }
      }
    }
  }
`;

const BOT_UA_EXCLUSIONS = [
  "%bot%", "%crawl%", "%curl%", "%headless%", "%HeadlessChrome%",
  "%spider%", "%python%", "%wget%", "%Go-http-client%", "%okhttp%",
  "%axios%", "%scrapy%", "%phantomjs%",
];

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required${apply ? "" : " to query Cloudflare"}.`);
  return value;
}

async function getArticles() {
  const directory = path.join(process.cwd(), "src/content/blog");
  return (await fs.readdir(directory))
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => name.slice(0, -4))
    .sort();
}

async function cloudflareCount(slug, since, until) {
  const token = process.env.CF_ANALYTICS_TOKEN || requiredEnv("CLOUDFLARE_API_TOKEN");
  const filter = {
    datetime_geq: since,
    datetime_lt: until,
    clientRequestHTTPHost: HOST,
    clientRequestPath: `/writing/${slug}`,
    clientRequestHTTPMethod: "GET",
    edgeResponseStatus_geq: 200,
    edgeResponseStatus_lt: 400,
    requestSource: "eyeball",
    AND: BOT_UA_EXCLUSIONS.map((pattern) => ({ userAgent_notlike: pattern })),
  };
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: QUERY,
      variables: { zoneTag: process.env.CLOUDFLARE_ZONE_ID || DEFAULT_ZONE_ID, filter },
    }),
  });
  const payload = await response.json();
  if (!response.ok || payload.errors?.length) {
    throw new Error(payload.errors?.map((error) => error.message).join("; ") || `Cloudflare HTTP ${response.status}`);
  }
  return Number(payload.data?.viewer?.zones?.[0]?.views?.[0]?.count ?? 0);
}

async function d1Query(sql, params) {
  const response = await fetch(
    `${D1_API_URL}/accounts/${requiredEnv("CLOUDFLARE_ACCOUNT_ID")}/d1/database/${requiredEnv("CLOUDFLARE_D1_DATABASE_ID")}/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${requiredEnv("CLOUDFLARE_D1_API_TOKEN")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sql, params }),
    },
  );
  const payload = await response.json();
  if (!response.ok || !payload.success || !payload.result?.[0]?.success) {
    throw new Error(payload.errors?.map((error) => error.message).join("; ") || "D1 import failed.");
  }
}

async function main() {
  const cutover = new Date();
  const since = new Date(cutover.getTime() - WINDOW_DAYS * DAY_MS).toISOString();
  const until = cutover.toISOString();
  const slugs = await getArticles();
  const rows = [];

  // Query canonical paths independently. A top-N query can silently omit
  // lower-traffic posts and create incorrect zero baselines.
  for (const slug of slugs) {
    const count = await cloudflareCount(slug, since, until);
    rows.push({ slug, count });
    console.log(`${slug}: ${count.toLocaleString("en-US")} views`);
  }

  console.log(`\nWindow: ${since} → ${until} (exclusive)`);
  if (!apply) {
    console.log("Dry run only. Re-run with --apply after reviewing the counts.");
    return;
  }

  for (const row of rows) {
    await d1Query(
      `INSERT INTO article_view_baselines
        (slug, view_count, source, source_window_start, cutover_at, imported_at)
       VALUES (?, ?, 'cloudflare-http-requests', ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(slug) DO UPDATE SET
         view_count = excluded.view_count,
         source = excluded.source,
         source_window_start = excluded.source_window_start,
         cutover_at = excluded.cutover_at,
         imported_at = CURRENT_TIMESTAMP`,
      [row.slug, row.count, since, until],
    );
  }
  console.log(`Imported ${rows.length} article baselines into D1.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
