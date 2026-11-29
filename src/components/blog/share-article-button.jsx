"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareArticleButton({ title, description }) {
  const [shared, setShared] = useState(false);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title, text: description, url: window.location.href });
      else await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      window.setTimeout(() => setShared(false), 1800);
    } catch (error) {
      if (error?.name !== "AbortError") console.error("Failed to share article", error);
    }
  };

  return (
    <button type="button" onClick={share} className="inline-flex h-10 w-fit cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-clay-400/60 hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-500">
      {shared ? <Check className="size-4 text-emerald-600" /> : <Share2 className="size-4" />}
      {shared ? "Link copied" : "Share article"}
    </button>
  );
}
