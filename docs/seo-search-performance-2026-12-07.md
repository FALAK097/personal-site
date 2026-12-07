# Weekly SEO/AEO/GEO performance pass — 2026-12-07

## Executive summary

- Google Search Console's latest finalized 28-day window is **November 8–December 5**, compared with **October 11–November 7**. Clicks rose from **3 to 15** and impressions from **181 to 2,247**; average position moved from **7.3 to 17.4** as the site began appearing for more, broader queries.
- The clearest content opportunities remain the Obsidian/Syncthing guide and the Mac-awake guide. Both already answer the observed queries directly; the Dokploy page has only one visible matching query impression, so a broad rewrite is not supported.
- The XML sitemap is healthy in Google and Bing (**22 URLs**, no sitemap errors). Bing reports **22 pages in index**, but its latest crawl statistics also show aggregate 4xx/crawl-error counts that `GetCrawlIssues` does not identify by URL.
- Mojeek's search pages returned an Altcha verification challenge for all tested queries. This prevents a reliable PageQuery/indexing conclusion; it is not evidence that the site is absent.
- Local changes add `X-Robots-Tag: noindex, follow` to the two machine-readable LLM text routes after GSC showed each had been indexed. They are local only and were not submitted to IndexNow.

## Google Search Console

Property: `sc-domain:falakgala.dev`
Search type: Web; finalized data through December 5.

| Period | Clicks | Impressions | CTR | Impression-weighted position |
| --- | ---: | ---: | ---: | ---: |
| Nov 8–Dec 5 | 15 | 2,247 | 0.67% | 17.4 |
| Oct 11–Nov 7 | 3 | 181 | 1.66% | 7.3 |

The position change should be read alongside the much larger impression set, not as evidence of a site-wide loss. The previous window had very little coverage; the current window includes many newly surfaced non-brand queries.

### Priority pages and query evidence

| Page | Clicks | Impressions | CTR | Avg. position | Query evidence |
| --- | ---: | ---: | ---: | ---: | --- |
| `/writing/sync-obsidian-notes-with-syncthing` | 8 | 1,282 | 0.62% | 11.7 | `syncthing obsidian`: 123 impressions, position 8.2; `obsidian syncthing`: 84, position 6.9 |
| `/writing/keep-your-mac-awake-while-ai-agents-code` | 0 | 106 | 0% | 8.6 | `raycast caffeinate`: 12 impressions, position 7.6; `caffeinate raycast`: 6, position 8.7 |
| `/writing/zero-build-deployments-with-dokploy` | 0 | 41 | 0% | 10.3 | Only one visible matching query row, `vps for dokploy` (1 impression, position 9) |

GSC URL Inspection passed for all four checked public pages: the three opportunities above and `/site-map`. Indexed status and breadcrumb/rich-result checks passed; no crawl or canonical issue was returned.

### Sitemap

- `https://falakgala.dev/sitemap.xml`: **processed**, 22 submitted URLs, **0 errors / 0 warnings**.
- Last downloaded: **December 6, 2026**.
- The XML sitemap, Firecrawl map, and Bing feed each contain 22 URLs.
- The sitemap-details response returned `indexed: 0`, which conflicts with individual URL Inspection results showing indexed pages. This field was not treated as an index-coverage total.

## Bing Webmaster and IndexNow

The Bing Webmaster JSON API was called through the established API path. Credentials are not included in this report.

| Check | Result |
| --- | --- |
| `GetFeeds` | `https://falakgala.dev/sitemap.xml` — `Success`, 22 URLs; last submitted Nov 27 and last crawled Dec 3 |
| Latest `GetCrawlStats` | Dec 6: 21 pages crawled, 22 in index, 26 HTTP 2xx, 11 HTTP 4xx, 0 HTTP 5xx, 0 robots blocks, 11 aggregate crawl errors |
| `GetCrawlIssues` | Empty; the aggregate 4xx/errors cannot be mapped to a URL from this response |
| `GetQueryStats` / `GetPageStats` | Empty |
| `GetRankAndTrafficStats` | 0 impressions / 0 clicks across the returned daily rows |
| `GetUrlInfo` | Records returned for all three priority URLs; latest crawls were Dec 2 (Obsidian), Dec 6 (Mac awake), and Nov 26 (Dokploy) |

The existing IndexNow workflow completed successfully on **December 6** for the latest `main` head and submits the live sitemap URLs. No manual IndexNow submission was made because the local noindex-header change is not deployed.

## Mojeek discovery

Queries included terms in every case:

- `"falakgala.dev" portfolio`
- `site:falakgala.dev portfolio`

All four Mojeek result pages presented an **Altcha verification challenge**. PageQuery/domain results were therefore inaccessible; this report makes no claim that either site is or is not indexed.

Requests using the MojeekBot user-agent received HTTP 200 for `/robots.txt`, `/sitemap.xml`, the homepage, `/site-map`, and the priority articles. The public HTML pages had self-canonical URLs, `index, follow` directives, server-rendered H1 content, and internal links. The 22-URL human-readable `/site-map` is crawlable and linked in the site navigation/footer. This checks the response to that user-agent string; the crawler's source IP was not verified from server logs.

Mojeek's [crawler guidance](https://www.mojeek.com/bot.html) says it follows robots.txt and `noindex`/`nofollow` meta tags, and its community explains that Mojeek does not provide manual URL submission or use XML sitemaps for discovery in the same way as Google/Bing. If a later PageQuery check remains absent after crawlable internal links and genuine external links are established, the official escalation paths are [Mojeek contact](https://www.mojeek.com/about/contact) and the [Mojeek crawling and webmaster discussion](https://community.mojeek.com/t/crawling-and-webmaster/215).

## Firecrawl research and copy review

Firecrawl mapped **22 live URLs** and scraped the three high-signal pages plus current result pages.

| Opportunity | Titles and snippets | Headings and questions | Internal links, originality, and freshness |
| --- | --- | --- | --- |
| Obsidian + Syncthing | The page title and description say “How to Sync Obsidian Across Devices for Free With Syncthing” and name the supported platforms. Current results include Syncthing docs, Obsidian community questions, and independent setup guides. | The article answers “Can You Sync Obsidian Across Devices for Free?” and covers six setup steps, device support, conflicts, backup, and security. | 34 first-party links support discovery; original screenshots and a 201-file/47 MiB personal setup distinguish it from generic guides. Updated Nov 27; GSC last crawled Dec 6. No rewrite. |
| Keeping a Mac awake for AI agents | The title targets keeping a Mac awake for AI agents; the description names Amphetamine, Raycast Coffee, and `caffeinate`. The current Masset result focuses more narrowly on Amphetamine and `caffeinate`. | The page gives a command-scoped answer, compares three methods, and answers how to stop `caffeinate`, lid-closed use, and battery impact. | 26 first-party links; original method comparison and practical command examples. Updated Nov 30; GSC last crawled Dec 1. Monitor the 106 impressions / 0 clicks before revising a title/snippet that already matches intent. |
| Dokploy VPS deployment | The title names Next.js, FastAPI, VPS, and Dokploy; the description previews the GitHub Actions → GHCR → VPS pipeline. Current results emphasize Dokploy install, production, and zero-downtime instructions. | Headings cover the stack, post-to-main deployment flow, remote builds, API, worker, database, DNS, and trade-offs; no question expansion is warranted from the single visible query impression. | 28 first-party links; the OutCallerAI architecture is an original case study rather than a generic installation rewrite. Updated Nov 30; GSC last crawled Nov 26. Hold. |

## Files changed

- `src/app/llms.txt/route.js` — add `X-Robots-Tag: noindex, follow`.
- `src/app/llms-full.txt/route.js` — add `X-Robots-Tag: noindex, follow`.
- `docs/seo-search-performance-2026-12-07.md` — this report.

GSC had reported `/llms.txt` and `/llms-full.txt` as submitted/indexed (last crawled Nov 25 and Nov 27), while their production text responses had no `X-Robots-Tag`. The local headers keep these machine-readable documents crawlable for direct retrieval while asking compliant search engines not to list them as result pages. This change is not live yet.

## Validation

- Read `AGENTS.md` and the installed Next.js 16.3.5 metadata, robots, and Route Handler guides before editing.
- `pnpm build`: **passed**, 49/49 static pages generated.
- Local dev-server checks: `/`, `/site-map`, and all three priority articles returned **200** with titles and H1 content.
- Local dev-server checks: `/llms.txt` and `/llms-full.txt` returned **200** with `X-Robots-Tag: noindex, follow`.
- `git diff --check`: passed.
- Next.js still warns that the existing `middleware` convention is deprecated in favor of `proxy`; this pass did not change it.
- These changes are being raised for review in a PR; no deployment was performed.

## Sources

- Google Search Console MCP: fixed-period comparison, page/query data, URL Inspection, and sitemap details.
- Bing Webmaster JSON API: feeds, crawl stats/issues, query/page stats, rank/traffic stats, and URL information.
- Firecrawl: live site map, priority-page scrapes, and current result-page research.
- [Syncthing documentation](https://docs.syncthing.net/intro/getting-started.html)
- [Obsidian community: Syncthing between desktop and mobile](https://forum.obsidian.md/t/question-about-synching-desktop-and-mobile-using-syncthing/33161)
- [Masset: keep a Mac awake for AI agents](https://www.getmasset.com/resources/blog/keep-your-mac-awake-for-ai-agents)
- [Dokploy installation documentation](https://docs.dokploy.com/docs/core/installation)
- [Hetzner: setup Dokploy on a VPS](https://community.hetzner.com/tutorials/setup-dokploy-on-your-vps/)
- [MojeekBot guidance](https://www.mojeek.com/bot.html)
- [Mojeek: crawling and webmaster](https://community.mojeek.com/t/crawling-and-webmaster/215)
