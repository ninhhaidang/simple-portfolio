import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "../globals.css";
import { Nav } from "@/components/nav";
import { TooltipProvider } from "@/components/ui/tooltip";
import { profile } from "@/data/profile";
import { dict, locales } from "@/i18n";
import { getLocale } from "@/i18n/server";
import { themeScript } from "@/lib/theme";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});


export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return {
    metadataBase: new URL(profile.siteUrl),
    title: {
      default: `${profile.name} · ${profile.title[lang]}`,
      template: `%s · ${profile.name}`,
    },
    description: profile.description[lang],
    openGraph: { siteName: profile.name, locale: lang, type: "website" },
  };
}

export default async function RootLayout({ children, modal }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const t = dict[lang];

  return (
    <html lang={lang} className={`${font.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-grid min-h-dvh">
        <TooltipProvider>
          <Nav lang={lang} labels={{ ...t.nav, toggleTheme: t.toggleTheme }} />
          <main className="mx-auto max-w-5xl px-4 pt-12 pb-16">{children}</main>
          <footer className="mx-auto max-w-5xl px-4 pb-10 text-sm text-muted-foreground">
            <p className="border-t pt-10">
              {t.footer}{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-foreground decoration-forest underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </p>
          </footer>
          {modal}
        </TooltipProvider>
      </body>
    </html>
  );
}
