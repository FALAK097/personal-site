import Link from "next/link";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/custom/page-header";
import { getAllPosts } from "@/lib/blog-source";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Site map",
  description:
    "Browse the main pages, engineering articles, and machine-readable resources on Falak Gala's website.",
  path: "/site-map",
});

const mainPages = [
  ["Home", "/"],
  ["About", "/about"],
  ["Writing", "/writing"],
  ["Projects", "/projects"],
  ["Bookmarks", "/bookmarks"],
  ["Stats", "/stats"],
  ["Contact", "/contact"],
];

const discoveryResources = [
  ["RSS feed", "/rss.xml"],
  ["LLMs context", "/llms.txt"],
  ["Full LLMs context", "/llms-full.txt"],
  ["XML sitemap", "/sitemap.xml"],
];

function LinkList({ items }) {
  return (
    <ul className="grid gap-2 text-sm sm:grid-cols-2">
      {items.map(([label, href]) => (
        <li key={href}>
          <Link
            href={href}
            className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function SiteMapPage() {
  const posts = await getAllPosts();

  return (
    <div className="page-shell">
      <Navbar />
      <main className="page-main">
        <div className="space-y-10">
          <PageHeader
            title="site map"
            intro="A complete, human-readable directory of the public pages and writing on this site."
          />

          <section className="space-y-4" aria-labelledby="main-pages-heading">
            <h2 id="main-pages-heading" className="text-base font-medium">
              Main pages
            </h2>
            <LinkList items={mainPages} />
          </section>

          <section className="space-y-4" aria-labelledby="writing-heading">
            <h2 id="writing-heading" className="text-base font-medium">
              Writing
            </h2>
            <LinkList items={posts.map((post) => [post.title, post.url])} />
          </section>

          <section className="space-y-4" aria-labelledby="discovery-heading">
            <h2 id="discovery-heading" className="text-base font-medium">
              Feeds and discovery files
            </h2>
            <LinkList items={discoveryResources} />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
