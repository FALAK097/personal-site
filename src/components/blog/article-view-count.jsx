"use client";

import { useEffect, useRef, useState } from "react";
import { formatViewCount } from "@/lib/article-views-core";

export function ArticleViewCount({ slug, track = false, className = "" }) {
  const [count, setCount] = useState(null);
  const eventId = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      const options = { signal: controller.signal, cache: "no-store" };
      let response;

      if (track) {
        eventId.current ??= crypto.randomUUID();
        response = await fetch("/api/article-views", {
          ...options,
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, eventId: eventId.current }),
        });
      } else {
        response = await fetch(`/api/article-views?slugs=${encodeURIComponent(slug)}`, options);
      }

      if (!response.ok) return;
      const payload = await response.json();
      const nextCount = track ? payload.count : payload.counts?.[slug];
      if (Number.isFinite(nextCount)) setCount(nextCount);
    };

    load().catch(() => undefined);
    return () => controller.abort();
  }, [slug, track]);

  return (
    <span className={`inline-flex tabular-nums ${className}`}>
      {Number.isFinite(count) ? `${formatViewCount(count)} views` : "\u00a0"}
    </span>
  );
}

export function useArticleViewCounts(slugs) {
  const [counts, setCounts] = useState({});
  const key = slugs.join(",");

  useEffect(() => {
    if (!key) return undefined;
    const controller = new AbortController();
    fetch(`/api/article-views?slugs=${encodeURIComponent(key)}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (payload?.counts) setCounts(payload.counts);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [key]);

  return counts;
}
