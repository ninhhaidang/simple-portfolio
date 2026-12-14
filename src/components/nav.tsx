"use client";

import { Fragment, useLayoutEffect } from "react";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { locales, localePath, type Locale } from "@/i18n";
import { applyTheme } from "@/lib/theme";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}

export function Nav({
  lang,
  labels,
}: {
  lang: Locale;
  labels: { home: string; about: string; toggleTheme: string };
}) {
  // Route segments, not the URL: the proxy rewrite makes the URL differ between server and client.
  const segments = useSelectedLayoutSegments().filter((s) => !s.startsWith("__"));
  // Switching locale re-renders <html> and drops the class the inline script set;
  // client-rendered pages (404) never run that script at all.
  useLayoutEffect(applyTheme, [lang]);
  const path = `/${segments.join("/")}`;
  const items = [
    { path: "/", label: labels.home },
    { path: "/about", label: labels.about },
  ];

  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-6">
      <nav className="flex gap-6 text-sm">
        {items.map((item) => (
          <Link
            key={item.path}
            href={localePath(lang, item.path)}
            aria-current={item.path === path ? "page" : undefined}
            className={cn(
              "text-muted-foreground transition-colors hover:text-foreground",
              item.path === path && "font-medium text-foreground",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <div className="text-xs font-medium tracking-wider">
          {locales.map((l, i) => (
            <Fragment key={l}>
              {i > 0 && <span className="mx-1.5 text-muted-foreground/50">/</span>}
              <Link
                href={localePath(l, path)}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
                className={cn(
                  "transition-colors hover:text-foreground",
                  l === lang ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {l.toUpperCase()}
              </Link>
            </Fragment>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={labels.toggleTheme}
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          <Moon className="size-[18px] dark:hidden" />
          <Sun className="hidden size-[18px] dark:block" />
        </button>
      </div>
    </header>
  );
}
