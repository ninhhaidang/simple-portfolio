import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { dict, type Locale } from "@/i18n";
import { noBreakHyphen } from "@/lib/utils";

export function getProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  // shortcut: an unknown slug's first hit streams the 404 page (noindex) with status 200,
  // since cacheComponents forbids dynamicParams; 404-ing it in src/proxy.ts would fix that.
  if (!project) notFound();
  return project;
}

// Shared by the project page and the modal that intercepts it on Home.
export async function ProjectDetail({ project, lang }: { project: Project; lang: Locale }) {
  const { default: Content } = await import(`@/content/projects/${project.slug}/${lang}.mdx`);

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.name}</h1>
      <p className="mt-3 max-w-prose text-lg text-muted-foreground">{noBreakHyphen(project.summary[lang])}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <span className="text-muted-foreground">{project.internal && `${dict[lang].internal} · `}{project.year}</span>
        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {project.tech.map((t) => (
            <li key={t}>
              {t}
            </li>
          ))}
        </ul>
        {project.links?.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
          >
            {l.label}
            <ArrowUpRight className="size-3.5" />
          </a>
        ))}
      </div>

      <div className="mt-8 max-w-prose">
        <Content />
      </div>
    </>
  );
}
