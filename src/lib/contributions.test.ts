import { describe, expect, it } from "vitest";
import { buildGraph, type ContributionCalendar } from "./contributions";

type Day = ContributionCalendar["weeks"][number]["contributionDays"][number];

// Builds a calendar of consecutive days starting at `start`, split into Sunday-first weeks.
function calendar(start: string, days: number, level: Day["contributionLevel"] = "NONE") {
  const weeks: ContributionCalendar["weeks"] = [];
  const d = new Date(`${start}T00:00:00Z`);
  for (let i = 0; i < days; i++) {
    const weekday = d.getUTCDay();
    if (weekday === 0 || weeks.length === 0) weeks.push({ contributionDays: [] });
    weeks.at(-1)!.contributionDays.push({
      date: d.toISOString().slice(0, 10),
      weekday,
      contributionCount: level === "NONE" ? 0 : 3,
      contributionLevel: level,
    });
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return { totalContributions: 42, weeks } satisfies ContributionCalendar;
}

describe("buildGraph", () => {
  it("places each day on its week column and weekday row", () => {
    // 2025-12-10 is a Wednesday, so the first week is partial.
    const g = buildGraph(calendar("2025-12-10", 10));
    expect(g.columns).toBe(2);
    expect(g.cells[0]).toMatchObject({ date: "2025-12-10", col: 0, row: 3 });
    expect(g.cells.at(-1)).toMatchObject({ date: "2025-12-19", col: 1, row: 5 });
  });

  it("maps GitHub levels to 0-4", () => {
    expect(buildGraph(calendar("2026-01-04", 1, "FOURTH_QUARTILE")).cells[0].level).toBe(4);
    expect(buildGraph(calendar("2026-01-04", 1, "NONE")).cells[0].level).toBe(0);
  });

  it("labels the first week starting in each month", () => {
    // Sunday 2026-02-01 starts February exactly on a week boundary.
    const g = buildGraph(calendar("2026-01-04", 9 * 7));
    expect(g.months).toEqual([
      { month: 0, col: 0 },
      { month: 1, col: 4 },
      { month: 2, col: 8 },
    ]);
  });

  it("drops a leading label that would collide with the next", () => {
    // Starts 2025-12-24: December gets one week, January starts at column 2.
    const g = buildGraph(calendar("2025-12-24", 6 * 7));
    expect(g.months[0]).toEqual({ month: 0, col: 2 });
  });

  it("formats a year range across New Year", () => {
    expect(buildGraph(calendar("2025-12-24", 20)).years).toBe("2025–2026");
    expect(buildGraph(calendar("2026-03-01", 20)).years).toBe("2026");
  });
});
