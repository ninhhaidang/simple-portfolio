import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { alternates } from "@/i18n";

const paths = ["/", "/about", ...projects.map((p) => `/projects/${p.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const { languages } = alternates("vi", path);
    const abs = (p: string) => new URL(p, profile.siteUrl).toString();
    const langs = { vi: abs(languages.vi), en: abs(languages.en) };
    return [langs.vi, langs.en].map((url) => ({ url, alternates: { languages: langs } }));
  });
}
