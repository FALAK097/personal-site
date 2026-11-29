"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function ArticleToc({ items = [], variant = "desktop" }) {
  const links = useMemo(
    () => items.filter((item) => item.url?.startsWith("#")),
    [items],
  );
  const [activeId, setActiveId] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const headings = links
      .map((item) => document.getElementById(item.url.slice(1)))
      .filter(Boolean);

    if (!headings.length) return undefined;

    let frame = 0;
    const update = () => {
      const marker = window.innerHeight * 0.24;
      const passed = headings.filter(
        (heading) => heading.getBoundingClientRect().top <= marker,
      );
      setActiveId((passed.at(-1) ?? headings[0]).id);

      const article = headings[0].closest("article");
      if (article) {
        const rect = article.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight * 0.45);
        setProgress(Math.min(100, Math.max(0, ((-rect.top + marker) / total) * 100)));
      }
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [links]);

  if (links.length < 2) return null;

  const navigation = (
    <nav aria-label="On this page">
      <ol className="space-y-0.5 text-[0.82rem]">
        {links.map((item) => {
          const id = item.url.slice(1);

          return (
            <li key={item.url} style={{ paddingLeft: `${Math.max(0, item.depth - 2) * 10}px` }}>
              <a
                href={item.url}
                aria-current={activeId === id ? "location" : undefined}
                className={cn(
                  "block border-l py-1.5 pl-3 leading-[1.35] no-underline transition-colors",
                  activeId === id
                    ? "border-clay-500 font-medium text-foreground"
                    : "border-border/80 text-muted-foreground hover:border-clay-300 hover:text-foreground",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );

  if (variant === "mobile") {
    return (
      <details className="group mb-10 rounded-2xl border border-border bg-muted/25 p-4 min-[1080px]:hidden">
        <summary className="cursor-pointer list-none font-medium text-foreground marker:content-none">
          <span className="flex items-center justify-between">
            On this page
            <span className="font-mono text-muted-foreground transition-transform group-open:rotate-45">+</span>
          </span>
        </summary>
        <div className="mt-4 border-t border-border pt-4">{navigation}</div>
      </details>
    );
  }

  return (
    <aside
      className="hidden max-h-[calc(100vh-8rem)] self-start overflow-y-auto pr-2 min-[1080px]:sticky min-[1080px]:top-24 min-[1080px]:block"
      aria-label="Table of contents"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground">On this page</p>
        <span className="font-mono text-[0.62rem] tabular-nums text-muted-foreground">{Math.round(progress)}%</span>
      </div>
      <div className="mb-4 h-px overflow-hidden bg-border" aria-hidden="true">
        <div className="h-full bg-clay-500 transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
      {navigation}
    </aside>
  );
}
