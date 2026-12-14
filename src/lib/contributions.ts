// Shape of GitHub's GraphQL `contributionCalendar`.
export type ContributionCalendar = {
  totalContributions: number;
  weeks: {
    contributionDays: {
      date: string; // YYYY-MM-DD
      weekday: number; // 0 = Sunday
      contributionCount: number;
      contributionLevel:
        | "NONE"
        | "FIRST_QUARTILE"
        | "SECOND_QUARTILE"
        | "THIRD_QUARTILE"
        | "FOURTH_QUARTILE";
    }[];
  }[];
};

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

export type Level = (typeof LEVELS)[keyof typeof LEVELS];

/** Lays the calendar out as a week-per-column grid with month labels. */
export function buildGraph(calendar: ContributionCalendar) {
  const weeks = calendar.weeks.filter((w) => w.contributionDays.length > 0);

  const cells = weeks.flatMap((week, col) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVELS[day.contributionLevel] as Level,
      col,
      row: day.weekday,
    })),
  );

  // A month label sits on the first week that starts in that month.
  const months: { month: number; col: number }[] = [];
  weeks.forEach((week, col) => {
    const month = Number(week.contributionDays[0].date.slice(5, 7)) - 1;
    if (months.at(-1)?.month !== month) months.push({ month, col });
  });
  // The partial first week can leave its label crammed against the next one.
  if (months.length > 1 && months[1].col - months[0].col < 3) months.shift();

  const fromYear = cells[0]?.date.slice(0, 4) ?? "";
  const toYear = cells.at(-1)?.date.slice(0, 4) ?? "";
  const years =
    fromYear === toYear ? fromYear : `${fromYear}–${toYear.slice(2)}`;

  return {
    cells,
    months,
    columns: weeks.length,
    total: calendar.totalContributions,
    years,
  };
}
