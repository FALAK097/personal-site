import { getAllPosts } from "@/lib/blog-source";
import { getArticleViewCounts, recordArticleView } from "@/lib/article-views";
import {
  isValidArticleSlug,
  isValidViewEventId,
} from "@/lib/article-views-core";

export const dynamic = "force-dynamic";

function json(data, init) {
  return Response.json(data, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...init?.headers,
    },
  });
}

async function publishedSlugSet() {
  return new Set((await getAllPosts()).map((post) => post.slug));
}

export async function GET(request) {
  const requested = new URL(request.url).searchParams
    .get("slugs")
    ?.split(",")
    .filter(Boolean)
    .slice(0, 50) ?? [];
  const published = await publishedSlugSet();
  const slugs = [...new Set(requested)].filter(
    (slug) => isValidArticleSlug(slug) && published.has(slug),
  );

  if (!slugs.length) return json({ counts: {} });

  try {
    return json({ counts: await getArticleViewCounts(slugs) });
  } catch {
    return json({ counts: {} }, { status: 503 });
  }
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  const requestOrigin = new URL(request.url).origin;
  if (origin !== requestOrigin || (fetchSite && fetchSite !== "same-origin")) {
    return json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return json({ error: "JSON is required." }, { status: 415 });
  }

  const body = await request.json().catch(() => null);
  if (!isValidArticleSlug(body?.slug) || !isValidViewEventId(body?.eventId)) {
    return json({ error: "Invalid view event." }, { status: 400 });
  }

  const published = await publishedSlugSet();
  if (!published.has(body.slug)) {
    return json({ error: "Article not found." }, { status: 404 });
  }

  try {
    if (process.env.NODE_ENV !== "production") {
      const counts = await getArticleViewCounts([body.slug]);
      return json({ count: counts[body.slug] ?? 0, recorded: false });
    }

    return json({
      count: await recordArticleView(body.slug, body.eventId),
      recorded: true,
    });
  } catch {
    return json({ error: "View counter unavailable." }, { status: 503 });
  }
}
