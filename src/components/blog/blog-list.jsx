"use client";

import { format } from "date-fns";
import Link from "next/link";
import { useArticleViewCounts } from "@/components/blog/article-view-count";
import { formatViewCount } from "@/lib/article-views-core";

export function BlogList({ posts }) {
  const counts = useArticleViewCounts(posts.map((post) => post.slug));

  return (
    <div>
      <div>
        <div>
          {posts.map((post) => (
            <article key={post.slug} className="group flat-row">
              <Link
                href={`/writing/${post.slug}`}
                className="portfolio-hover block"
              >
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-medium text-foreground transition-colors group-hover:text-[#2563eb] dark:group-hover:text-clay-500">
                      {post.title}
                    </h2>
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                  <div className="flex gap-2 font-mono text-xs text-muted-foreground/80">
                    <time dateTime={post.date}>
                      {format(new Date(post.date), "MMM dd, yyyy")}
                    </time>
                    <span>•</span>
                    <span>{post.readingTime} min read</span>
                    <span>•</span>
                    <span className="inline-flex min-w-[4.5rem] tabular-nums">
                      {Number.isFinite(counts[post.slug])
                        ? `${formatViewCount(counts[post.slug])} views`
                        : "\u00a0"}
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
