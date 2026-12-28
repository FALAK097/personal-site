# Weekly SEO/AEO/GEO audit — December 28, 2026 IST

Status: draft audit; access and inspection gaps below remain open. No production changes and no confirmed submissions; no submission was repeated after interruption.

## GSC

GSC MCP used first. Final Web comparison: November 29–December 26 versus November 1–28. Settled through December 26. Property totals include subdomains; page/query rows are separate and anonymized queries are omitted.

| Period | Clicks | Impressions | CTR | Weighted position |
| --- | ---: | ---: | ---: | ---: |
| current | 11 | 2653 | 0.41% | 16.3 |
| previous | 12 | 1046 | 1.15% | 15.5 |

Sitemap MCP status: valid, zero errors/warnings; 22 submitted URLs. Full query, page, query/page and daily exports are in the evidence JSON.

Priority pages (at least 25 impressions and CTR below 2%, or position 4–15):

| URL | Impressions | CTR | Position |
| --- | ---: | ---: | ---: |
| https://falakgala.dev/writing/sync-obsidian-notes-with-syncthing | 1520 | 0.33% | 13.5 |
| https://falakgala.dev/writing/every-developer-should-set-up-their-terminal-like-this | 262 | 0.76% | 30.6 |
| https://falakgala.dev/writing/keep-your-mac-awake-while-ai-agents-code | 195 | 0.51% | 9.4 |

URL inspection was interrupted and some requests returned DNS errors for searchconsole.googleapis.com. Complete coverage of every changed public URL is not established. 

## Bing/IndexNow

Read the established prior T3 thread and reused its JSON API route. Resumed collection could not recover an available credential from the local credential source. Complete fresh GetFeeds/GetCrawlStats/GetCrawlIssues/GetQueryStats/GetPageStats/GetRankAndTrafficStats/GetUrlInfo coverage remains outstanding; no historical figures substituted. No SubmitFeed or IndexNow action repeated after interruption because prior request completion could not be established. No unpublished URL submitted.

## Mojeek

Exact domain, brand and site-scoped queries with a term were attempted; see credential-free evidence for status/CAPTCHA observations. Missing or blocked results leave PageQuery/indexing unknown. Simulated MojeekBot HTTP requests establish response delivery only, not authentic crawler activity. Live sitemap URLs, robots and rendered-page checks are retained when collection succeeded. Both sites already have /site-map; no duplicate HTML index is warranted.

Mojeek discovery depends on crawlable HTML navigation and genuine incoming links. No manual add-URL submission made. Official escalation: https://www.mojeek.com/about/contact and https://community.mojeek.com/t/crawling-and-webmaster/215. No contact sent.

## Firecrawl research

Applied firecrawl-seo-audit, firecrawl-market-research and better-writing. Fresh Firecrawl maps retained in ~/Downloads/seo-weekly-2026-12-28/. Earlier temporary SERP artifacts were lost; resumed public search is a fallback, not a claim of completed Firecrawl competitor scraping.

Top opportunities: Obsidian/Syncthing, terminal setup, and keeping a Mac awake. Current Obsidian title/snippet already states free device sync; headings cover mobile limits, conflict recovery and backups, with original annotated setup screenshots and internal navigation. Updated December 14. Current results emphasize Android shared storage and recovery: https://obsidian.md/help/android and https://filinkov.org/posts/syncrhonization-obsidian-notes-with-syncthing/. Terminal results emphasize reproducible setup: https://christianaquino.dev/how-to/mac-terminal-ghostty/. Complete per-page heading/snippet/link comparisons for terminal and awake pages remain outstanding; no speculative rewrite made.

## Files changed

Only this dated report and docs/seo-evidence-2026-12-28.json. No source/content change justified by the completed evidence. Better-writing review of inspected copy: no actionable writing findings; approval does not extend to uninspected pages.

## Validation

Read each AGENTS.md and installed Next.js generate-metadata.md before source changes (none made). Fresh origin/main worktrees preserve original dirty checkouts. Frozen dependency installs completed under Node 24.11.0 inside both isolated worktrees; no dependency symlinks or wider-root cache reuse. Personal Site declares no Node pin; Node 24 was used. Waitlyze declares Node 24. The explicit scheduled request authorizes local builds despite Waitlyze AGENTS.md reserving them for CI.

Fresh pnpm build passed (exit 0), generating 49/49 static pages. All 22 live sitemap URLs returned HTTP 200 under the simulated MojeekBot user agent; search tests returned 403, so indexing remains unknown. Independent review checked metric accuracy, privacy and scope; findings addressed. CI remains pending. Draft status is required until inspection, research and provider-access gaps are resolved.
