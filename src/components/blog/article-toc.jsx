"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function ArticleToc({ items = [], variant = "desktop" }) {
  const links = useMemo(
    () => items.filter((item) => item.url?.startsWith("#")),
    [items],
  );
  const [activeId, setActiveId] = useState("");
  const scrollRef = useRef(null);

  // Keep the active entry visible inside the TOC's own scroll area, without
  // ever scrolling the page itself.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || !activeId || container.clientHeight === 0) return;
    const active = container.querySelector('[aria-current="location"]');
    if (!active) return;
    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const padding = 40;
    if (activeRect.top >= containerRect.top + padding && activeRect.bottom <= containerRect.bottom - padding) return;
    const top =
      container.scrollTop + (activeRect.top - containerRect.top) - container.clientHeight / 2 + activeRect.height / 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
  }, [activeId]);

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
            <li key={item.url} className="min-w-0" style={{ paddingLeft: `${Math.max(0, item.depth - 2) * 10}px` }}>
              <a
                href={item.url}
                aria-current={activeId === id ? "location" : undefined}
                className={cn(
                  "relative block py-1.5 pl-5 pr-1 leading-[1.4] no-underline transition-colors [overflow-wrap:anywhere]",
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
        <div ref={scrollRef} className="toc-scroll mt-4 max-h-[50vh] overflow-y-auto overflow-x-hidden border-t border-border pt-4">{navigation}</div>
      </details>
    );
  }

  return (
    <aside
      className="hidden max-h-[calc(100vh-8rem)] min-w-0 flex-col self-start min-[1200px]:sticky min-[1200px]:top-24 min-[1200px]:flex"
      aria-label="Table of contents"
    >
      <p className="mb-4 shrink-0 text-xs font-medium uppercase tracking-[0.08em] text-foreground">On this page</p>
      <div ref={scrollRef} className="toc-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain pr-1">
        {navigation}
      </div>
    </aside>
  );
}
