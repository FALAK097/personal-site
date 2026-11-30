# Weekly SEO/AEO/GEO performance pass — 2026-11-30

## Executive summary

- Google Search Console's latest complete 28-day window is **2026-11-01 through 2026-11-28**. Compared with **2026-10-04 through 2026-10-31**, clicks increased from **3 to 12** and impressions from **162 to 1,046**.
- CTR declined from **1.85% to 1.15%**, while average position moved from **6.4 to 15.5**. This is primarily a broader-ranking effect: recently published articles now appear for many new non-brand queries, often below the strongest existing positions.
- The clearest near-page-one opportunities are the Obsidian + Syncthing guide, the Mac-awake guide, and the Dokploy deployment guide. The Obsidian article already received a substantial evidence-backed update on November 27 and now has the strongest intent match of the three, so it was deliberately left unchanged.
- All **10 article URLs changed since the previous pass are indexed** in Google. GSC reports no canonical, robots, fetch, or rich-result errors for them.
- Google and Firecrawl both see **21 canonical sitemap URLs**. Google's sitemap is clean and was downloaded on November 30.
- Bing's stored sitemap has refreshed to **21 URLs** and remains successful. Bing still reports **0 search impressions and 0 clicks**, **16 pages in the index**, and no URL-level crawl issues. Ten confirmed-live changed article URLs were submitted through the repository's IndexNow script and accepted with HTTP 200.

## Google Search Console performance

| Metric | Nov 1–28 | Oct 4–31 | Change |
| --- | ---: | ---: | ---: |
| Clicks | 12 | 3 | +9 (+300%) |
| Impressions | 1,046 | 162 | +884 (+545.7%) |
| CTR | 1.15% | 1.85% | -0.70 percentage points |
| Average position | 15.5 | 6.4 | 9.1 positions lower |

The position decline is not evidence of a site-wide loss by itself. The current period contains a much larger set of queries and newly ranking articles. Clicks and impressions both grew, while the most actionable issue is that snippets are not yet earning clicks at the same rate as the older, narrower query set.

### Priority page evidence

| Page | Clicks | Impressions | CTR | Position | Decision |
| --- | ---: | ---: | ---: | ---: | --- |
| Obsidian + Syncthing | 6 | 572 | 1.05% | 9.3 | Preserve the fresh Nov 27 title, answer-first section, caveats, screenshots, and original setup evidence |
| Keep Mac awake for AI agents | 0 | 52 | 0% | 8.8 | Replace the clever title with the direct task, add an answer-first command and explicit question coverage |
| Dokploy VPS deployment | 0 | 41 | 0% | 10.3 | Put “Dokploy” in the title and make the snippet state the no-build-on-server architecture directly |
| Terminal setup | 0 | 68 | 0% | 42.8 | Monitor; visibility exists, but the average rank is too low for a snippet-only rewrite to be the highest-leverage change |
| Production Graph RAG | 0 | 29 | 0% | 43.0 | Preserve the differentiated 22,000-document case study; no evidence supports a broad rewrite |

The homepage also recorded 29 impressions at position 5.6, but its visible query sample is dominated by site and brand checks. There is not enough intent evidence to justify another homepage rewrite.

### Changed article inspection

GSC URL Inspection and indexing checks were run for every article changed after the November 27 pass:

| Article URL | GSC result | Last crawled |
| --- | --- | --- |
| `/writing/every-developer-should-set-up-their-terminal-like-this` | Indexed; rich results pass | Nov 26 |
| `/writing/free-custom-email-domain` | Indexed; no indexing issues | Oct 18 |
| `/writing/keep-your-mac-awake-while-ai-agents-code` | Indexed; rich results pass | Nov 28 |
| `/writing/mac-apps-for-developers-and-ai-workflows` | Indexed; rich results pass | Nov 27 |
| `/writing/reclaim-mac-storage-and-battery-mole-aldente` | Indexed; rich results pass | Nov 26 |
| `/writing/stop-paying-for-github-actions-self-host-woodpecker-ci` | Indexed; rich results pass | Nov 26 |
| `/writing/tracking-unique-visitors` | Indexed; rich results pass | Nov 29 |
| `/writing/underrated-mac-utilities-that-fix-macos-defaults` | Indexed; rich results pass | Nov 26 |
| `/writing/whatsapp-setup-guide-part-1` | Indexed; rich results pass | Nov 29 |
| `/writing/whatsapp-setup-guide-part-2` | Indexed; rich results pass | Nov 28 |

The aggregate inspection summary is **10 indexed, 0 not indexed, 0 canonical issues, 0 robots blocks, and 0 fetch issues**.

### Google sitemap

- URL: `https://falakgala.dev/sitemap.xml`
- Status: not pending
- URLs: 21
- Last downloaded: 2026-11-30 03:39
- Errors: 0
- Warnings: 0

No Google sitemap resubmission was needed.

## Bing Webmaster and IndexNow

The Bing Webmaster JSON API path established in the earlier T3 search-performance thread was reused without writing the credential to this report or the repository.

| API area | Result |
| --- | --- |
| `GetFeeds` | `https://falakgala.dev/sitemap.xml` is successful, contains 21 URLs, and was last crawled Nov 27 |
| `GetCrawlStats` | Latest day (Nov 29): 15 pages crawled, 16 in index, 19 2xx responses, 1 4xx response, 0 5xx, 0 robots blocks, and 3 aggregate crawl errors |
| `GetCrawlIssues` | No active URL-level issues returned |
| `GetQueryStats` | Empty |
| `GetPageStats` | Empty |
| `GetRankAndTrafficStats` | 0 impressions and 0 clicks through the latest returned day |
| `GetUrlInfo` | Existing crawl records were returned for several changed articles; newly discovered articles remain incomplete in Bing's URL database |

The single aggregate 4xx and three crawl errors cannot currently be mapped to a live URL because `GetCrawlIssues` is empty. The live sitemap is already successful, recently crawled, and matches the 21-URL Firecrawl map, so another sitemap submission would add no useful discovery signal.

IndexNow was appropriate for the article-layout/content changes that had already reached production. All 10 changed article URLs were checked first for HTTP 200 and a self-referencing canonical, then submitted with `scripts/indexnow.mjs`. IndexNow returned **HTTP 200**. The two local improvements in this pass were not submitted because they are not deployed.

## Live site map and result research

Firecrawl mapped **21 live URLs**, exactly matching the current sitemap: seven main pages and 14 articles. No orphaned sitemap entry or unexpected query-string URL appeared in the map.

### 1. Obsidian + Syncthing

- **Search intent:** free cross-device Obsidian sync, especially Syncthing setup, device support, conflicts, and the iOS caveat.
- **Current page:** direct title and description; 2,600+ words; answer-first question; 19 useful sections; original screenshots and a peer-to-peer diagram; explicit conflict, backup, security, and device-availability coverage; updated Nov 27.
- **Result set:** Obsidian's official help page is authoritative but broad. A competing 2026 guide compares seven methods and has a much larger FAQ, but is less specific to a real Syncthing setup. The site's article is more original and operationally concrete.
- **Decision:** no new rewrite. The title and opening already match the high-impression queries (`syncthing obsidian`, `obsidian syncthing`, and free cross-device variants), and the update is too recent for another broad change to be evidence-based.

### 2. Keep a Mac awake for AI agents

- **Search intent:** a quick way to prevent idle sleep during an agent, build, or migration; users also ask how to stop the assertion, whether closed-lid use works, and what happens to battery life.
- **Current result gap:** the old title was memorable but did not start with the task. The article had strong Amphetamine, Raycast Coffee, and `caffeinate` examples, but less explicit question coverage than current Raycast and command-focused results.
- **Result set:** Raycast uses a direct “How to Keep Your Mac Awake” title, a short answer, a method table, and five FAQs. A current `caffeinate` guide leads with copyable commands and closed-lid/battery questions.
- **Change:** direct intent-matching title and description, a command-scoped short answer, and three concise safety/operation questions. The original three-option comparison and internal links were preserved.

### 3. Deploy Next.js + FastAPI on a VPS with Dokploy

- **Search intent:** Dokploy-specific VPS setup and production deployment, not a generic VPS explainer.
- **Current page:** 2,400+ words, an original OutCallerAI architecture, concrete GHCR/Dokploy/Traefik boundaries, health checks, migrations, workers, DNS, managed PostgreSQL, rollback, and tradeoffs.
- **Result set:** Dokploy's official Next.js page is authoritative but very thin. Current third-party results put “Dokploy” and “Next.js” directly in the title and focus on Dockerfiles, standalone output, runtime configuration, and health checks.
- **Change:** add “Dokploy” to the title and rewrite the description around the differentiating no-build-on-server pipeline. The original case study was not expanded or copied from competitors.

## Local improvements

1. `src/content/blog/keep-your-mac-awake-while-ai-agents-code.mdx`
   - Replaced the clever title with the direct AI-agent/macOS task.
   - Tightened the snippet around the three actual methods.
   - Added an answer-first, command-scoped `caffeinate` example.
   - Added concise stop, lid-closed, and battery questions.
   - Kept the command example scoped to one child process and clarified that AC-power assertions are not a safe closed-lid override.
   - Updated the article date to 2026-11-30.
2. `src/content/blog/zero-build-deployments-with-dokploy.mdx`
   - Added Dokploy to the title.
   - Replaced the broad description with the specific GitHub Actions → GHCR → Dokploy/VPS flow.
   - Updated the article date to 2026-11-30.

No meta-keywords, copied competitor text, speculative claims, or broad low-signal rewrites were added.

## Validation

- Read the repository `AGENTS.md` and the bundled Next.js 16.3.5 metadata and JSON-LD guidance before editing.
- `pnpm build`: passed; Next.js compiled, typechecked, and generated 48/48 static pages.
- Built output contains the new titles, descriptions, canonical metadata, Open Graph metadata, Twitter metadata, and November 30 modified dates.
- `git diff --check`: passed.
- Existing build warning: the repository still uses the deprecated `middleware` file convention; Next.js recommends migrating to `proxy`. This pass did not change routing infrastructure.
- No commit, push, deployment, or pull request was created.

## Research sources

- Google Search Console MCP: fixed-period performance, page/query data, URL Inspection, indexing issue checks, and sitemap status.
- Bing Webmaster API: feeds, crawl stats, crawl issues, query stats, page stats, rank/traffic stats, and URL information.
- Firecrawl map and search/scrape results for the live site and the three selected result sets.
- [Obsidian sync help](https://obsidian.md/help/sync-notes)
- [Free Obsidian sync methods comparison](https://www.stephanmiller.com/sync-obsidian-vault-across-devices/)
- [Raycast guide to keeping a Mac awake](https://www.raycast.com/guides/how-to-keep-your-mac-awake)
- [Current caffeinate command guide](https://macky.dev/blog/caffeinate-mac)
- [Dokploy Next.js documentation](https://docs.dokploy.com/docs/core/nextjs)
- [Current Next.js + Dokploy deployment guide](https://czay.dev/en/blog/self-hosting-nextjs-dokploy-docker)
