import Link from "next/link";
import { dict, localePath } from "@/i18n";
import { getLocale } from "@/i18n/server";

export default async function NotFound() {
  const lang = await getLocale();
  const t = dict[lang];
  return (
    <div className="py-24 text-center">
      <p className="text-6xl font-bold tracking-tight">404</p>
      <p className="mt-4 text-muted-foreground">{t.notFound}</p>
      <Link href={localePath(lang, "/")} className="mt-8 inline-block font-medium underline underline-offset-4">
        {t.backHome}
      </Link>
    </div>
  );
}
