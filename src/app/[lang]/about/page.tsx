import type { Metadata } from "next";
import AboutVi from "@/content/about/vi.mdx";
import AboutEn from "@/content/about/en.mdx";
import { alternates, dict } from "@/i18n";
import { getLocale } from "@/i18n/server";

const content = { vi: AboutVi, en: AboutEn };

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: dict[lang].nav.about, alternates: alternates(lang, "/about") };
}

export default async function About() {
  const lang = await getLocale();
  const Content = content[lang];
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{dict[lang].nav.about}</h1>
      <div className="mt-8 max-w-prose">
        <Content />
      </div>
    </article>
  );
}
