import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProject, ProjectDetail } from "@/components/project-detail";
import { projects } from "@/data/projects";
import { alternates, dict, localePath } from "@/i18n";
import { getLocale } from "@/i18n/server";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const lang = await getLocale();
  const project = getProject((await params).slug);
  return {
    title: project.name,
    description: project.summary[lang],
    alternates: alternates(lang, `/projects/${project.slug}`),
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const lang = await getLocale();
  const project = getProject((await params).slug);

  return (
    <article>
      <Link
        href={`${localePath(lang, "/")}#projects`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {dict[lang].backHome}
      </Link>
      <div className="mt-8">
        <ProjectDetail project={project} lang={lang} />
      </div>
    </article>
  );
}
