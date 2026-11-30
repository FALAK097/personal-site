# Search performance and Mojeek discovery — 2026-11-30

## Executive summary

- A fresh Google Search Console MCP pull covered the latest complete 28 days, **November 1–28**, against **October 4–31**. On the `sc-domain:falakgala.dev` property, page rows for the main `falakgala.dev` host and its `www` alias totalled **10 clicks / 1,056 impressions** (0.95% CTR), compared with **3 / 239** (1.26%) in the previous window. The domain property also contains subdomains; those are excluded from the main-site figures here.
- The strongest opportunities remain the Obsidian + Syncthing guide (**572 impressions, 6 clicks, position 9.3**), the Mac-awake guide (**52 impressions, 0 clicks, position 8.8**), and the Dokploy deployment guide (**41 impressions, 0 clicks, position 10.3**).
- GSC URL inspection passed for all **10 recently changed article URLs**. The sitemap has **21 URLs**, was downloaded on November 30, and has no errors or warnings.
- Bing’s sitemap is successful at 21 URLs; crawl issues and query/page statistics are empty. No additional IndexNow submission was made because the changes in this worktree are not deployed.
- Mojeek search pages were blocked by an Altcha verification challenge (HTTP 403), so this pass does **not** infer that either site is absent from Mojeek’s index. The live homepage, sitemap, and inspected articles are crawlable and contain canonical and `index, follow` metadata. A human-readable site map has been added locally to give crawlers and readers another HTML discovery path.

## Google Search Console

Property: `sc-domain:falakgala.dev`

| Period   | Clicks | Impressions |   CTR | Impression-weighted page position |
| -------- | -----: | ----------: | ----: | --------------------------------: |
| Nov 1–28 |     10 |       1,056 | 0.95% |                              14.8 |
| Oct 4–31 |      3 |         239 | 1.26% |                               6.5 |

The figures above filter the domain property’s page rows to `falakgala.dev` and `www.falakgala.dev`. The full domain property returned 13 clicks and 1,127 impressions in the current window, including project subdomains. Query rows returned fewer impressions than page rows because Search Console withholds some low-volume queries.

The first November 30 report captured a different same-day snapshot (12 clicks / 1,046 impressions). Search Console can revise recent data; this supplement records the later MCP result and states its host filter explicitly.

### Highest-priority pages

| Page                                    | Clicks | Impressions |   CTR | Avg. position | Decision                                                                                                 |
| --------------------------------------- | -----: | ----------: | ----: | ------------: | -------------------------------------------------------------------------------------------------------- |
| Obsidian + Syncthing                    |      6 |         572 | 1.05% |           9.3 | Keep the recent, original setup guide; its title and opening question already match the dominant intent. |
| Keep a Mac awake for AI agents          |      0 |          52 |    0% |           8.8 | Make the task explicit in the title and answer the command-first question immediately.                   |
| Next.js + FastAPI on a VPS with Dokploy |      0 |          41 |    0% |          10.3 | Name Dokploy in the result title and describe the registry-first deployment path.                        |

The leading Obsidian queries include `syncthing obsidian` (70 impressions, position 7.0) and `obsidian syncthing` (47 impressions, position 6.3). The Mac page also has emerging `raycast caffeinate` queries (10 impressions, position 8.0). The Dokploy page’s visible query sample is sparse (`vps for dokploy`, 1 impression), so its page-level impressions—not a broad keyword rewrite—support the focused metadata update.

### Changed article URLs and sitemap

GSC batch inspection returned **10/10 submitted and indexed**, with no canonical, crawl, or rich-result issues. The three selected pages in the table above were inspected along with the other recently changed articles.

- Sitemap: `https://falakgala.dev/sitemap.xml`
- Status: not pending; **21 URLs**
- Last downloaded: **2026-11-30 03:39**
- Errors / warnings: **0 / 0**

No GSC sitemap resubmission was needed.

## Bing Webmaster and IndexNow

The established Bing Webmaster JSON API access path from the prior T3 thread was used without writing credentials to this report or the repository.

| API area                         | Result                                                                                       |
| -------------------------------- | -------------------------------------------------------------------------------------------- |
| `GetFeeds`                       | `https://falakgala.dev/sitemap.xml` successful, 21 URLs, last crawled Nov 27                 |
| Latest `GetCrawlStats` (Nov 29)  | 15 pages crawled; 16 in index; 19 HTTP 2xx, 1 HTTP 4xx, 0 HTTP 5xx; 3 aggregate crawl errors |
| `GetCrawlIssues`                 | No active URL-level issues                                                                   |
| `GetQueryStats` / `GetPageStats` | Empty                                                                                        |
| `GetRankAndTrafficStats`         | 0 clicks and 0 impressions through the latest returned day                                   |
| `GetUrlInfo`                     | Existing records for some changed articles; no record yet for the Mac-awake URL              |

Because Bing’s sitemap is already successful and matches the current live sitemap, it was not resubmitted. The one 4xx and three aggregate crawl errors cannot be mapped to a URL because `GetCrawlIssues` returned no active issues.

No IndexNow request was made for this worktree’s changes: the added `/site-map` page and revised article metadata have not reached production. Submitting local-only URLs would be premature.

## Mojeek discovery check

- Live Firecrawl map: **21 URLs**, matching the GSC sitemap count.
- MojeekBot user-agent requests to the homepage, the three priority articles, `robots.txt`, and `sitemap.xml` succeeded. The homepage and priority articles returned HTML with canonical URLs and `index, follow` metadata.
- `robots.txt` allows `/` for the default crawler group and advertises the XML sitemap.
- Production `/site-map` currently returns **404**. The new route and links are local changes only; no deployment was requested.
- Direct Mojeek searches for `site:falakgala.dev portfolio` and `site:waitlyze.com waitlist` returned an Altcha challenge through Firecrawl and HTTP 403 through a plain request. This is an access limitation, not evidence of zero indexed pages.
- Mojeek’s webmaster community says sites are discovered automatically and there is no manual site-submission route. It recommends prominent, genuine links. The HTML site map is therefore an additional internal discovery surface, not a guaranteed indexing or submission mechanism.

## SERP and page review

### Obsidian + Syncthing

The live title directly promises free cross-device Obsidian sync. Its answer-first section addresses whether Obsidian can sync across devices for free; the article adds first-hand vault details, setup steps, conflict handling, backup/security caveats, and an iOS limitation. Firecrawl’s result set included Obsidian’s official sync documentation, Syncthing community discussions, and a current third-party comparison. The site’s operational detail is original and more specific than a generic method list. Since the article was recently refreshed and already has the strongest page-one signal, it was left unchanged.

### Keeping a Mac awake for AI agents

Current results lead with the task and distinguish terminal commands, menu-bar utilities, and agent-aware tools. The existing article already compares Amphetamine, Raycast Coffee, and `caffeinate`, with original screenshots and product-specific instructions. This pass updates the title and snippet to state the task directly, adds a short answer with a command-scoped example, clarifies closed-lid safety, and adds stop, lid, and battery questions. Existing related Mac-workflow links remain intact.

### Dokploy deployment

The result set includes Dokploy-specific deployment guides, registry documentation, and a GitHub implementation guide. The article already has an original OutCallerAI architecture and detailed CI, GHCR, Traefik, FastAPI, Prefect, database, and rollback coverage. The local title now names Dokploy, and the description distinguishes the build-on-GitHub / pull-on-VPS setup. No competitor copy was reused.

## Local changes

- `src/app/site-map/page.jsx`: adds a server-rendered human directory of main pages, all writing, and discovery resources.
- `src/app/sitemap.js`: includes `/site-map`.
- `src/components/footer.jsx`: links to the directory beside the existing `llms.txt` link.
- `src/content/blog/keep-your-mac-awake-while-ai-agents-code.mdx`: clearer title/description, answer-first command, safer closed-display wording, and three focused FAQs.
- `src/content/blog/zero-build-deployments-with-dokploy.mdx`: title and snippet now identify Dokploy and the actual deployment architecture.

No meta-keywords, keyword stuffing, copied competitor wording, or broad Obsidian rewrite was added.

## Validation and scheduling

- Read `AGENTS.md` and the installed Next.js **16.3.5** layouts/pages and sitemap guides before editing.
- `pnpm build`: passed; **49/49** static pages generated. The existing middleware-to-proxy deprecation warning remains.
- Local production-server check: `/site-map` and `/sitemap.xml` returned **200**; sitemap contains **22** URLs including the new route; the directory renders writing and feed links with a canonical URL.
- `git diff --check`: passed.
- No commit, push, deployment, or new pull request was made.
- The existing weekly scheduled task already covers both Personal Site and Waitlyze, Mojeek checks, and the research workflow; no duplicate schedule was created.

## Sources

- Google Search Console MCP: period comparison, page/query data, sitemap details, and batch URL inspection.
- Bing Webmaster API: feeds, crawl stats/issues, query/page stats, rank/traffic stats, and URL information.
- Firecrawl live site map and result research for Obsidian sync, Mac sleep prevention, and Dokploy deployment.
- [Obsidian sync help](https://obsidian.md/help/sync-notes)
- [Raycast: keep your Mac awake](https://www.raycast.com/guides/how-to-keep-your-mac-awake)
- [Dokploy Next.js documentation](https://docs.dokploy.com/docs/core/nextjs)
- [Mojeek: crawling and webmaster](https://community.mojeek.com/t/crawling-and-webmaster/215)
- [Mojeek: indexing my site](https://community.mojeek.com/t/indexing-my-site-on-mojeek/2170)
- [Mojeek content policy](https://www.mojeek.com/about/content/)
