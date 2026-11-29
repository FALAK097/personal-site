import { format } from "date-fns";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatViewCount } from "@/lib/article-views-core";

function PostMeta({ post, count }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 font-mono text-[0.68rem] text-muted-foreground/85">
      <time dateTime={post.date}>{format(new Date(post.date), "MMM d, yyyy")}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingTime} min</span>
      <span aria-hidden="true">·</span>
      <span className="min-w-[4.6rem] tabular-nums">{formatViewCount(count)} views</span>
    </div>
  );
}

export function BlogList({ posts, viewCounts = {} }) {
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const remaining = posts.filter((post) => post.slug !== featured?.slug);

  return (
    <div>
      {featured ? (
        <article className="mb-10 overflow-hidden rounded-[1.4rem] border border-border/80 bg-muted/20">
          <Link href={`/writing/${featured.slug}`} className="group block p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-clay-700 dark:text-clay-300">Featured note</span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
            <h2 className="mt-8 max-w-[22ch] text-2xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-[2rem]">{featured.title}</h2>
            <p className="mt-4 max-w-[66ch] text-[0.95rem] leading-7 text-muted-foreground">{featured.description}</p>
            <div className="mt-6"><PostMeta post={featured} count={viewCounts[featured.slug]} /></div>
          </Link>
        </article>
      ) : null}

      <div className="border-t border-border/70">
        {remaining.map((post) => (
          <article key={post.slug} className="group border-b border-border/70">
            <Link href={`/writing/${post.slug}`} className="grid gap-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8">
              <div>
                <h2 className="text-base font-medium leading-6 tracking-[-0.015em] text-foreground transition-colors group-hover:text-clay-700 dark:group-hover:text-clay-300">{post.title}</h2>
                <p className="mt-2 line-clamp-2 max-w-[68ch] text-sm leading-6 text-muted-foreground">{post.description}</p>
              </div>
              <div className="sm:pt-1"><PostMeta post={post} count={viewCounts[post.slug]} /></div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
