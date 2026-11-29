import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getPostBySlug, getAllPosts } from "@/lib/blog-source";
import { getArticleTheme } from "@/lib/article-theme";

export const dynamic = "force-static";
export const alt = "Falak Gala — engineering writing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

const geistBold = fs.readFileSync(path.join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf"));
const geistRegular = fs.readFileSync(path.join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf"));

function hash(value) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function Motif({ seed, accent, secondary }) {
  return (
    <svg width="380" height="260" viewBox="0 0 380 260" style={{ position: "absolute", right: 38, top: 34 }}>
      {Array.from({ length: 11 }, (_, row) =>
        Array.from({ length: 16 }, (_, column) => {
          const a = Math.sin(column * 0.72 + row * 0.36 + seed * 0.00001);
          const b = Math.cos(column * 0.27 - row * 0.61 + seed * 0.00003);
          const energy = (a + b + 2) / 4;
          return (
            <circle
              key={`${row}-${column}`}
              cx={column * 24 + 8}
              cy={row * 23 + 8 + (a + b) * 6}
              r={1.4 + energy * 3.5}
              fill={(row + column) % 4 === 0 ? secondary : accent}
              opacity={0.1 + energy * 0.38}
            />
          );
        }),
      )}
    </svg>
  );
}

export default async function Image({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const seed = hash(slug);
  const style = getArticleTheme(slug);
  const { accent, secondary, surface } = style;
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(post?.date ?? Date.now()));
  const title = post?.title ?? "Engineering notes by Falak Gala";
  const fontSize = title.length > 82 ? 57 : title.length > 58 ? 66 : 76;
  const kicker = post?.tags?.[0] ?? "Engineering notes";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        flexDirection: "column",
        justifyContent: "space-between",
        background: `linear-gradient(135deg, ${surface} 0%, #F8F5EE 72%, ${secondary}18 100%)`,
        color: "#171717",
        padding: "52px 58px 48px",
        fontFamily: "Geist",
      }}
    >
      <div style={{ position: "absolute", inset: 24, display: "flex", border: "1px solid #D7D2C8" }} />
      <div style={{ position: "absolute", right: 0, top: 0, display: "flex", width: 14, height: "100%", background: `linear-gradient(180deg, ${accent}, ${secondary})` }} />
      <Motif seed={seed} accent={accent} secondary={secondary} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 19, fontWeight: 700 }}>
          <div style={{ width: 10, height: 10, display: "flex", borderRadius: 20, background: accent }} />
          Falak Gala
        </div>
        <div style={{ display: "flex", fontSize: 15, color: "#6B6862", letterSpacing: "0.11em", textTransform: "uppercase" }}>
          falakgala.dev / writing
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1030, marginTop: 28 }}>
        <div style={{ display: "flex", alignSelf: "flex-start", border: `1px solid ${accent}55`, background: `${accent}12`, color: accent, borderRadius: 999, padding: "8px 14px", fontSize: 15, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {kicker}
        </div>
        <div style={{ display: "flex", marginTop: 24, maxWidth: 960, fontSize, fontWeight: 700, lineHeight: 1.03, letterSpacing: "-0.045em" }}>
          {title}
        </div>
        <div style={{ display: "flex", width: 94, height: 7, borderRadius: 20, background: accent, marginTop: 24 }} />
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", borderTop: "1px solid #D7D2C8", paddingTop: 20 }}>
        <div style={{ display: "flex", maxWidth: 820, fontSize: 18, lineHeight: 1.4, color: "#56534E" }}>
          {post?.description}
        </div>
        <div style={{ display: "flex", flexShrink: 0, marginLeft: 28, fontSize: 15, color: "#6B6862" }}>
          {date} · {post?.readingTime ?? 1} min
        </div>
      </div>

      <div style={{ position: "absolute", left: 18, top: 18, width: 16, height: 16, display: "flex", borderLeft: `2px solid ${accent}`, borderTop: `2px solid ${accent}` }} />
      <div style={{ position: "absolute", right: 18, bottom: 18, width: 16, height: 16, display: "flex", borderRight: `2px solid ${secondary}`, borderBottom: `2px solid ${secondary}` }} />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistRegular, weight: 400 },
        { name: "Geist", data: geistBold, weight: 700 },
      ],
    },
  );
}
