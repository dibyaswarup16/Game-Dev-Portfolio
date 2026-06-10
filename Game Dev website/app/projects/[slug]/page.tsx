import { ProjectPageClient } from "@/components/ProjectPageClient";
import { defaultCmsContent } from "@/lib/cms";

export function generateStaticParams() {
  return defaultCmsContent.projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  return <ProjectPageClient slug={params.slug} />;
}
