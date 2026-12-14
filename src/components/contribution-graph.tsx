import { connection } from "next/server";
import { cn } from "@/lib/utils";
import { buildGraph, type Level } from "@/lib/contributions";
import { getContributionCalendar } from "@/lib/github";
import { profile } from "@/data/profile";
import { dict } from "@/i18n";
import { getLocale } from "@/i18n/server";

const LEVEL_CLASS: Record<Level, string> = {
  0: "bg-foreground/[0.06]",
  1: "bg-foreground/20",
  2: "bg-foreground/35",
  3: "bg-foreground/55",
  4: "bg-foreground/80",
};

export async function ContributionGraph() {
  // Render per request so the build never needs GITHUB_TOKEN; the fetch itself is cached hourly.
  await connection();
  const calendar = await getContributionCalendar(profile.githubUsername);
  if (!calendar) return null;

  const lang = await getLocale();
  const t = dict[lang];
  const g = buildGraph(calendar);

  return (
    <section className="mt-14">
      <div
        role="img"
        aria-label={`${g.total} ${t.contributions} · ${g.years}`}
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${g.columns}, minmax(0, 1fr))` }}
      >
        {g.months.map((m) => (
          <span
            key={m.col}
            className="mb-1 text-[9px] whitespace-nowrap text-muted-foreground uppercase sm:text-[10px] sm:tracking-wider"
            // Clamp the span so a label near the end can't add implicit columns.
            style={{ gridColumn: `${m.col + 1} / span ${Math.min(3, g.columns - m.col)}`, gridRow: 1 }}
          >
            {t.month(m.month)}
          </span>
        ))}
        {g.cells.map((c) => (
          <div
            key={c.date}
            title={t.contributionTitle(c.count, c.date)}
            className={cn("aspect-square rounded-[2px]", LEVEL_CLASS[c.level])}
            style={{ gridColumn: c.col + 1, gridRow: c.row + 2 }}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-4 text-[11px] tracking-widest text-muted-foreground uppercase">
        <span>
          <span className="font-medium text-foreground">{g.total.toLocaleString(lang)}</span>{" "}
          {t.contributions} · {g.years}
        </span>
        <span className="flex items-center gap-1.5" aria-hidden>
          {t.less}
          {([0, 1, 2, 3, 4] as const).map((l) => (
            <span key={l} className={cn("size-2.5 rounded-[2px]", LEVEL_CLASS[l])} />
          ))}
          {t.more}
        </span>
      </div>
    </section>
  );
}
