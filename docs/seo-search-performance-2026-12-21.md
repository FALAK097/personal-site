# Weekly SEO/AEO/GEO review — December 21, 2026 IST

## GSC

Used GSC MCP first. Latest settled day: December 19. Final Web data: November 22–December 19 versus October 25–November 21. Daily property totals (not sums of query/page rows):

| Period | Clicks | Impressions | CTR | Weighted average position |
| --- | ---: | ---: | ---: | ---: |
| current | 18 | 3032 | 0.59% | 17.4 |
| previous | 5 | 402 | 1.24% | 8.8 |

Page and query comparisons were separately retrieved without row caps. Query rows omit anonymized searches. No claim of AI citation gains is inferred from Web performance.

Sitemap valid: 22 URLs, zero errors/warnings. Inspected every live sitemap URL: **22 PASS / indexed**, covering all newly published or changed public URLs.


### Query evidence

| Query | Impressions | CTR | Position |
| --- | ---: | ---: | ---: |
| syncthing obsidian | 187 | 0.00% | 7.7 |
| obsidian syncthing | 123 | 0.00% | 5.7 |
| brew install --cask kamillobinski/thock/thock | 31 | 0.00% | 9 |
| obsidian sync | 18 | 0.00% | 29.9 |
| glyph markdown | 14 | 0.00% | 5.4 |
| obsidian and syncthing | 13 | 0.00% | 4.6 |
| raycast caffeinate | 13 | 0.00% | 7.8 |
| obsidian sync free | 12 | 0.00% | 22.9 |
| obsidian + syncthing | 10 | 0.00% | 5.5 |
| whatsapp cloud api | 10 | 0.00% | 47.3 |

## Bing/IndexNow

Reused the established Bing Webmaster JSON API after reading the prior T3 thread. Retrieved GetFeeds, GetCrawlStats, GetCrawlIssues, GetQueryStats, GetPageStats, GetRankAndTrafficStats and GetUrlInfo for the homepage and priority articles. Credentials excluded from artifacts.

Latest crawl row: 73 pages crawled, 25 indexed, 1 HTTP 4xx, 0 HTTP 5xx, 1 aggregate errors. URL-level crawl issues: 0. Query/page rows: 0 / 0. Bing returned history: 0 impressions, 0 clicks across 27 rows. Bing history is not the fixed GSC comparison window. HttpStatus 0 in URL records does not establish a live HTTP failure.
Personal sitemap feed Success, 22 URLs; no resubmission needed. Empty query/page rows do not prove zero indexing. No new deployed edit required IndexNow.

## Mojeek

All 22 sitemap URLs plus `/site-map` returned HTTP 200 using MojeekBot, with canonical tags, server-rendered H1s, and no page robots noindex/nofollow. Public paths are allowed by robots.txt. Both sites already provide crawlable HTML site maps; no duplicate index added. User-agent simulation verifies delivery, not authentic crawler activity.

Tested exact domain/brand and site-scoped queries with an additional term. Personal queries and Waitlyze brand query returned CAPTCHA; `site:waitlyze.com waitlist` returned 403. PageQuery presence and index coverage are therefore unknown, not zero. No bypass attempted.

Mojeek has no public manual add-URL service. Prioritize genuine incoming links and HTML navigation rather than repeated XML submissions. If absence is independently confirmed, use [official contact](https://www.mojeek.com/about/contact) or [webmaster community](https://community.mojeek.com/t/crawling-and-webmaster/215), supplying crawlability evidence. No escalation sent.

## Firecrawl research

Applied firecrawl-seo-audit, firecrawl-market-research and better-writing. Mapped both live sites, scraped the main opportunity article, and searched three opportunities per site. Research artifacts are in `/tmp/seo-weekly-20261221/`; do not treat temporary evidence as permanent storage.

| Page | Impressions | CTR | Position |
| --- | ---: | ---: | ---: |
| https://falakgala.dev/writing/sync-obsidian-notes-with-syncthing | 1759 | 0.45% | 12.7 |
| https://falakgala.dev/writing/keep-your-mac-awake-while-ai-agents-code | 182 | 0.55% | 9.3 |
| https://falakgala.dev/writing/reclaim-mac-storage-and-battery-mole-aldente | 89 | 2.25% | 12.3 |

Obsidian intent: setup, mobile limitations and conflict recovery. [Official Obsidian guidance](https://obsidian.md/help/sync-notes) notes that Syncthing's official Android client support was discontinued. This does not mean Obsidian's Android app was discontinued. Existing article already identifies community clients, iOS limits, pairing, backup and conflicts, with original annotated screenshots and source links. Its title/snippet answer the setup intent. Recently revised December 14; collect a full post-edit window before changing again.

Mac awake intent: command-lifetime sleep prevention, battery and lid behavior. [Caffeinagent](https://caffeinagent.com/blog/keep-mac-awake-while-command-runs) provides command-oriented coverage; existing article covers agent workflows. Verify the top page-query pairs before altering title/snippet; no unsupported closed-lid promise added.

Mole/AlDente intent: reclaim worktree storage and manage charging. SERP includes the original article and its Dev.to cross-post. Existing first-person workflow is original; 2%+ CTR does not justify a CTR rewrite. Retain focused headings and tool links. Next action: compare 28 post-edit days for each priority page against this baseline, targeting CTR improvement without claiming causation.

## Files changed

This dated report and the credential-free evidence JSON only. Source review found recent relevant improvements already present; no evidence justified another rewrite. Better-writing: no actionable findings in inspected copy; retain explicit fictional-example framing and descriptive destination links.

## Validation

Read repository AGENTS.md and installed Next.js metadata guide. Original dirty/behind checkout preserved; this report is isolated from current origin/main. The original dependency installation was not changed. This worktree reuses installed packages through a symlink. The default build encountered dependency-purge protection and Turbopack resolution-root restrictions; `pnpm build --webpack` passed.

Evidence archive: `docs/seo-evidence-2026-12-21.json` contains the exact page/query comparison and URL inspection results, plus credential-free Bing readback.

This is a report-only change; no application behavior changed. The audit initially stopped before publication under its old delivery instructions. The user subsequently authorized weekly commits, pushes and PRs for both projects. No merge or manual deployment is included.

- Evidence file: `docs/seo-evidence-2026-12-21.json`.
