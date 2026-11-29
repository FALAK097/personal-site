"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function ArticleToc({ items = [], variant = "desktop" }) {
  const links = useMemo(
    () => items.filter((item) => item.url?.startsWith("#")),
    [items],
  );
  const [activeId, setActiveId] = useState("");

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
      <ol className="space-y-1 border-l border-dashed border-clay-500/70 text-[0.84rem]">
        {links.map((item) => {
          const id = item.url.slice(1);

          return (
            <li key={item.url} style={{ paddingLeft: `${Math.max(0, item.depth - 2) * 10}px` }}>
              <a
                href={item.url}
                aria-current={activeId === id ? "location" : undefined}
                className={cn(
                  "relative block py-1.5 pl-5 leading-[1.4] no-underline transition-colors",
                  activeId === id
                    ? "font-normal text-foreground before:absolute before:-left-px before:top-0 before:h-full before:border-l-2 before:border-clay-500"
                    : "text-muted-foreground hover:text-foreground",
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
      <details className="group mb-10 rounded-2xl border border-border bg-muted/25 p-4 min-[1200px]:hidden">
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
      className="hidden max-h-[calc(100vh-8rem)] self-start overflow-y-auto pr-1 min-[1200px]:sticky min-[1200px]:top-24 min-[1200px]:block"
      aria-label="Table of contents"
    >
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-foreground">On this page</p>
      {navigation}
    </aside>
  );
}
