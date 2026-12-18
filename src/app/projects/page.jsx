import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/custom/page-header";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/lib/project-data";
import { createMetadata } from "@/lib/metadata";

const projectsDescription =
  "Projects by Falak Gala: production AI systems, developer tools, and SaaS products, including Waitlyze, a form builder and launch waitlist platform.";
const waitlyzeShareImage = {
  url: "/projects/waitlyze.png",
  width: 1734,
  height: 907,
  alt: "Waitlyze form builder and waitlist platform for forms, referrals, responses, and analytics.",
};
const projectsMetadata = createMetadata({
  title: "AI, SaaS & Developer Projects",
  description: projectsDescription,
  path: "/projects",
});

export const metadata = {
  ...projectsMetadata,
  openGraph: {
    ...projectsMetadata.openGraph,
    description: projectsDescription,
    images: [waitlyzeShareImage],
  },
  twitter: {
    ...projectsMetadata.twitter,
    description: projectsDescription,
    images: [waitlyzeShareImage],
  },
};

export default function ProjectsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects — Falak Gala",
    url: "https://falakgala.dev/projects",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: project.title,
          description: project.description,
          applicationCategory: "DeveloperApplication",
          ...(project.deployedUrl ? { url: project.deployedUrl } : {}),
          ...(project.githubUrl ? { sameAs: project.githubUrl } : {}),
          author: {
            "@id": "https://falakgala.dev/#person",
          },
          keywords: project.tags.join(", "),
        },
      })),
    },
  };

  return (
    <div className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="page-main">
        <div className="space-y-10">
          <PageHeader
            title="projects"
            intro="Production products, independent tools, and experiments I&apos;ve designed and shipped."
          />
          <ProjectList projects={projects} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
