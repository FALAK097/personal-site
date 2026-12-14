# Weekly SEO/AEO/GEO review — December 14, 2026

## GSC

Property: `sc-domain:falakgala.dev`. Web data is finalized through December 12. Compare **November 15–December 12** with **October 18–November 14**.

| Period | Clicks | Impressions | CTR | Average position |
| --- | ---: | ---: | ---: | ---: |
| Current 28 days | 20 | 2,911 | 0.69% | 16.5 |
| Previous 28 days | 3 | 170 | 1.76% | 8.3 |

These are domain-property totals, including subdomains. Page rows can count more impressions than property totals; anonymized queries are omitted, so query-row totals are not site totals. The aggregate change is consistent with broader visibility at lower positions, but these totals alone do not establish its cause or prove a ranking loss on the same queries.

| Priority article | Clicks | Page impressions | CTR | Position |
| --- | ---: | ---: | ---: | ---: |
| Obsidian + Syncthing | 10 | 1,764 | 0.57% | 12.2 |
| Keep your Mac awake | 0 | 120 | 0% | 8.4 |
| Underrated Mac utilities | 0 | 40 | 0% | 13.3 |

`syncthing obsidian` has 171 impressions at position 7.8; `obsidian syncthing` has 125 at 6.1, both with zero reported clicks. The Obsidian title now puts both products first and states the setup task; its description explicitly includes conflict recovery and iOS limitations. This is a small snippet experiment, not a predicted CTR gain. URL and article structure remain stable.

The terminal guide also has 275 impressions at position 32.0, and WhatsApp part one has 139 at 28.6. They remain watch items, behind the nearer-page-one opportunities above.

GSC sitemap: valid, **22 submitted URLs**, zero errors/warnings; downloaded December 14 at 04:23. URL Inspection covered all **22 live sitemap URLs: 22 PASS / submitted and indexed**. The Obsidian guide was last crawled December 14.

## Bing and IndexNow

All six established Bing API reports were retrieved, along with URL information for the Obsidian and Mac-awake articles. Credentials were handled transiently and are excluded from this report.

- `GetFeeds`: the production sitemap is successful with 22 URLs; no resubmission is warranted. The account also returns a separate Glyph subdomain feed, which is outside this pass.
- Latest `GetCrawlStats`: 22 crawled pages, 24 in index, 2 aggregate crawl errors, one HTTP 4xx, no HTTP 5xx or robots-blocked URLs.
- `GetCrawlIssues`, `GetQueryStats`, and `GetPageStats`: empty. Aggregate errors without URL details do not establish a specific local defect.
- `GetUrlInfo`: both inspected articles have crawl records. Bing's `HttpStatus: 0` is an API record value, not a live HTTP failure; current live requests return 200.
- [Existing IndexNow workflow](https://github.com/FALAK097/personal-site/actions/runs/47765355322) succeeded December 7 for current main. The local title edit is unpublished, so it was not submitted to IndexNow.

## Mojeek

Tested `falakgala.dev` and `site:falakgala.dev obsidian`. Both returned HTTP 403 with an automated-query network restriction. PageQuery/index coverage cannot be established from those responses. A bare `site:` query was not used as evidence.

All 22 sitemap URLs returned HTTP 200 to a MojeekBot user-agent request, with server-rendered H1 content, canonical URLs, index/follow metadata, and a link to the existing HTML site map. The root canonical differs only by the trailing slash. Robots.txt permits public content. This tests the user-agent response, not requests from verified Mojeek crawler IPs. No duplicate site map was added.

Mojeek's [bot documentation](https://www.mojeek.com/bot.html) explains its robots and noindex behavior. Its [webmaster discussion](https://community.mojeek.com/t/crawling-and-webmaster/215) describes link discovery and the absence of a public manual add-URL service. If accessible domain searches later show no result despite crawlability and genuine incoming links, escalate through [Mojeek contact](https://www.mojeek.com/about/contact) or its official community with URLs and crawl evidence. Indexing cannot be guaranteed by local edits.

## Firecrawl research and writing

Firecrawl mapped 22 live URLs, scraped the three priority articles, and searched each query cluster on December 14.

| Opportunity | Result-page and intent evidence | Titles, headings, questions, links, originality and freshness |
| --- | --- | --- |
| Obsidian + Syncthing | [Obsidian Help](https://obsidian.md/help/sync-notes) and [Obsidian Hub](https://publish.obsidian.md/hub/02+-+Community+Expansions/02.05+All+Community+Expansions/Auxiliary+Tools/Syncthing) address device compatibility and sync methods. | Existing guide has original screenshots, a real vault example, pairing steps, conflict recovery, versioning, backups and iOS caveats. Preserve those strengths; shorten the title and clarify the snippet. Modified date reflects this edit. |
| Raycast caffeinate | [Raycast's guide](https://www.raycast.com/guides/how-to-keep-your-mac-awake) and [Coffee extension](https://www.raycast.com/mooxl/coffee) match command/timer intent. | Existing title, direct command answer, flag table, lid-closed FAQ and internal Mac links cover intent. Coffee has recent releases, but no verified gap requires another article rewrite this week. |
| Thock installation | [Thock](https://thockapp.com/) and its [source repository](https://github.com/kamillobinski/thock) show the same Homebrew command as the article. | Existing utility heading, exact install command and developer-stack links answer the observed query (26 impressions, position 8.9). No new claim or rewrite. |

Better-writing review: the edited title and description describe the destination accurately, retain the site's practical voice, and avoid unsupported promises. Approve for the inspected copy only.

## Local files and validation

- `src/content/blog/sync-obsidian-notes-with-syncthing.mdx`: title, description, editorial modified date.
- `docs/seo-search-performance-2026-12-14.md`: this report.
- Read AGENTS.md and installed Next.js 16.3.5 metadata documentation before editing.
- `pnpm build`: passed, **49/49 static pages**, Node 24. The existing middleware-to-proxy deprecation warning remains. Built HTML contains the new title in page and metadata output.
- `git diff --check`: passed.
- Production-server smoke checks: edited article, `/site-map` and `/sitemap.xml` returned 200. Article output contains the new title and original canonical URL.
- Worktree: `/Users/falakgala/projects/.worktrees/personal-site-seo-weekly-2026-12-14`, branch `codex/weekly-seo-2026-12-14`, based on `9e3518e`.
- Original dirty/untracked work preserved. The scheduled audit was initially local; the user subsequently authorized committing, pushing and raising a PR. No merge or deployment is included.
- Independent review approved the content change; report wording was refined to distinguish an aggregate-data inference from a demonstrated cause.
