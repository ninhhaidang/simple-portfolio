import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Globe, Mail, MapPin, User } from "lucide-react";
import { ContributionGraph } from "@/components/contribution-graph";
import { AsciiGlobe } from "@/components/ascii-globe";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn, noBreakHyphen } from "@/lib/utils";
import { profile, type SocialIcon } from "@/data/profile";
import { projects } from "@/data/projects";
import { alternates, dict, localePath } from "@/i18n";
import { getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: alternates(await getLocale(), "/") };
}

function Icon({ icon }: { icon: SocialIcon }) {
  if (icon === "website") return <Globe className="size-5" />;
  if (icon === "email") return <Mail className="size-5" />;
  // Brand logos are single-colour SVGs used as a mask so they follow the text colour.
  return (
    <span
      className="block size-5 bg-current"
      style={{ mask: `url(/icons/${icon}.svg) center / contain no-repeat` }}
    />
  );
}

export default async function Home() {
  const lang = await getLocale();
  const t = dict[lang];

  const facts = [
    { label: t.location, icon: MapPin, value: profile.location[lang] },
    profile.pronouns && { label: t.pronouns, icon: User, value: profile.pronouns[lang] },
  ].filter((f) => !!f);

  return (
    <>
      {/* Profile beside the globe, so the globe's height doesn't push it apart. */}
      <section className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-5">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={88}
              height={88}
              preload
              unoptimized={profile.avatar.endsWith(".svg")}
              className="size-20 shrink-0 rounded-2xl border bg-card object-cover shadow-sm sm:size-22"
            />
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{profile.name}</h1>
              <p className="mt-1 text-lg text-muted-foreground">{profile.title[lang]}</p>
            </div>
          </div>

          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
            {facts.map(({ label, icon: FactIcon, value }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="flex items-center gap-2 text-[17px]">
                  <FactIcon className="size-4 shrink-0 text-muted-foreground" />
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-3 text-[17px] leading-8 text-muted-foreground">{profile.bio[lang]}</p>

          <ul className="mt-6 flex flex-wrap gap-5">
            {profile.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.icon !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
                  className="block text-foreground/70 transition-colors hover:text-foreground"
                >
                  <Icon icon={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <AsciiGlobe />
      </section>

      <Suspense fallback={<div className="mt-14 aspect-[53/10]" />}>
        <ContributionGraph />
      </Suspense>

      <section className="mt-14">
        <h2 className="sr-only">{t.techStack}</h2>
        <ul className=" flex flex-wrap gap-5">
          {profile.techStack.map((tech) => (
            <li key={tech.icon}>
              <Tooltip>
                <TooltipTrigger className="block rounded-md transition-transform hover:-translate-y-0.5">
                  <Image
                    src={`/icons/${tech.icon}.svg`}
                    alt={tech.name}
                    width={44}
                    height={44}
                    unoptimized
                    className={cn("size-11 opacity-75 grayscale transition hover:opacity-100 hover:grayscale-0", tech.invertOnDark && "dark:invert")}
                  />
                </TooltipTrigger>
                <TooltipContent>{tech.name}</TooltipContent>
              </Tooltip>
            </li>
          ))}
        </ul>
      </section>

      {projects.length > 0 && (
        <section id="projects" className="mt-14 scroll-mt-6">
          <h2 className="text-lg font-semibold tracking-tight">{t.projects}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  href={localePath(lang, `/projects/${p.slug}`)}
                  scroll={false}
                  className="flex h-full flex-col rounded-xl border bg-card p-5 transition-colors hover:border-forest/50"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-semibold">{p.name}</h3>
                    <span className="shrink-0 text-xs text-muted-foreground">{p.year}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{noBreakHyphen(p.summary[lang])}</p>
                  <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-4 text-xs text-muted-foreground">
                    {p.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
