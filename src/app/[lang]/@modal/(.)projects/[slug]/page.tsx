import { RouteModal } from "@/components/route-modal";
import { getProject, ProjectDetail } from "@/components/project-detail";
import { projects } from "@/data/projects";
import { dict } from "@/i18n";
import { getLocale } from "@/i18n/server";

// Opening a project from Home shows it here, over Home; a direct visit or reload renders
// projects/[slug]/page.tsx instead.
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectModal({ params }: { params: Promise<{ slug: string }> }) {
  const lang = await getLocale();
  const project = getProject((await params).slug);

  return (
    <RouteModal label={project.name} closeLabel={dict[lang].close}>
      <ProjectDetail project={project} lang={lang} />
    </RouteModal>
  );
}
