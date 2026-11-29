import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleToc } from "@/components/blog/article-toc";
import { ArticleHero } from "@/components/blog/article-hero";
import { ArticleViewCount } from "@/components/blog/article-view-count";
import { ShareArticleButton } from "@/components/blog/share-article-button";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function ArticleLink({ post, direction }) {
  if (!post) return <span />;
  const previous = direction === "previous";

  return (
    <Link
      href={`/writing/${post.slug}`}
      className={`group flex min-w-0 flex-col gap-2 rounded-2xl border border-border/70 bg-muted/20 p-5 no-underline transition-colors hover:border-clay-400/50 hover:bg-muted/45 ${previous ? "items-start" : "items-end text-right"}`}
    >
      <span className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {previous ? <ArrowLeft className="size-3.5" /> : null}
        {previous ? "Previous" : "Next"}
        {!previous ? <ArrowRight className="size-3.5" /> : null}
      </span>
      <span className="line-clamp-2 text-sm font-medium leading-6 text-foreground transition-colors group-hover:text-clay-700 dark:group-hover:text-clay-300">
        {post.title}
      </span>
    </Link>
  );
}

export default function BlogDetail({ post, children, toc, prevPost, nextPost }) {
  return (
    <main className="w-full flex-1 pb-20 pt-9 sm:pt-12">
      <header className="mx-auto w-full max-w-[780px] px-5">
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link href="/writing" className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground no-underline transition-colors hover:text-foreground">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Writing
          </Link>
        </nav>

        <ArticleHero slug={post.slug} />

        <h1 className="mt-8 max-w-[32ch] text-[1.65rem] font-medium leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[2rem]">
          {post.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs uppercase tracking-[0.04em] text-muted-foreground/90">
          <time dateTime={post.date}>{dateFormatter.format(new Date(post.date))}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime} min read</span>
          <span aria-hidden="true">·</span>
          <ArticleViewCount slug={post.slug} track />
          {post.updated ? <><span aria-hidden="true">·</span><span>Updated {dateFormatter.format(new Date(post.updated))}</span></> : null}
        </div>
        {post.tags?.length ? (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.04em] text-muted-foreground/70">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag}>#{tag.toLowerCase().replace(/\s+/g, "-")}</span>
            ))}
          </div>
        ) : null}
        <p className="mt-6 max-w-[68ch] text-base leading-7 text-muted-foreground">
          {post.description}
        </p>
      </header>

      <div className="mx-auto mt-14 grid w-full max-w-[1260px] items-start px-5 min-[1200px]:grid-cols-[minmax(160px,210px)_minmax(0,740px)_minmax(160px,210px)] min-[1200px]:gap-x-[30px]">
        <div className="hidden min-[1200px]:block" aria-hidden="true" />
        <article className="blog-prose prose prose-neutral min-w-0 max-w-[740px] dark:prose-invert prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-code:font-medium prose-pre:my-0 prose-pre:bg-transparent">
          <ArticleToc items={toc} variant="mobile" />
          {children}
        </article>
        <ArticleToc items={toc} />
      </div>

      <div className="site-container mt-16">
        <section className="flex flex-col gap-5 border-y border-border/70 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-base font-medium text-foreground">Worth sharing?</p><p className="mt-1 text-sm leading-6 text-muted-foreground">Send this article to someone building something similar.</p></div>
          <ShareArticleButton title={post.title} description={post.description} />
        </section>

        <nav aria-label="More writing" className="mt-10 grid gap-3 sm:grid-cols-2">
          <ArticleLink post={nextPost} direction="previous" />
          <ArticleLink post={prevPost} direction="next" />
        </nav>

        <div className="mt-10 rounded-2xl bg-muted/35 px-6 py-6 text-center sm:px-9">
          <p className="text-base font-medium text-foreground">Follow the next build note.</p>
          <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-6 text-muted-foreground">New articles on production AI, thoughtful frontend systems, and infrastructure, available through RSS.</p>
          <Link href="/rss.xml" className="mt-4 inline-flex text-sm font-medium text-clay-700 underline decoration-clay-300 underline-offset-4 dark:text-clay-300">Subscribe via RSS</Link>
        </div>
      </div>
    </main>
  );
}
