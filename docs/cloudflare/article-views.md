# Article views

Article views use Cloudflare D1 as the source of truth. The displayed value is:

```text
Cloudflare baseline through the exclusive cutover + unique D1 events at/after the cutover
```

Every rendered article navigation posts a random UUID. `article_view_events.event_id`
is the primary key, so a network retry is idempotent. Prefetches never execute the
client effect and therefore never count. The system stores no visitor identity.

## Rollout

1. Apply the schema before deploying application code:

   ```sh
   pnpm wrangler d1 migrations apply personal-site --remote
   ```

2. Deploy the Worker so new article events begin accumulating.

3. Dry-run a fresh baseline import. The script queries each canonical article
   path separately rather than relying on a top-N report:

   ```sh
   pnpm import:article-views
   ```

4. Review the per-article values, then import them with an exclusive cutover:

   ```sh
   pnpm import:article-views -- --apply
   ```

When the baseline advances, D1 events before the new cutover stop contributing,
so Cloudflare requests and D1 events cannot overlap. Checked-in seed values come
from `src/data/cloudflare-analytics-snapshot.json` and keep counts meaningful
before the rollout import.

## Environment

The read-only dry run needs `CF_ANALYTICS_TOKEN` (or
`CLOUDFLARE_API_TOKEN`). Applying also needs `CLOUDFLARE_ACCOUNT_ID`,
`CLOUDFLARE_D1_DATABASE_ID`, and `CLOUDFLARE_D1_API_TOKEN`.

Cloudflare adaptive request analytics is retention-limited. The imported baseline
is therefore the verified available history, not a claim of unavailable all-time
history. After the D1 cutover, counting is exact and retry-safe.
