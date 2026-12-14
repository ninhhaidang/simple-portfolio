import { cacheLife } from "next/cache";
import type { ContributionCalendar } from "./contributions";

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date weekday contributionCount contributionLevel } }
      }
    }
  }
}`;

/** Last 12 months of contributions, or null when GitHub can't be reached. */
export async function getContributionCalendar(
  login: string,
): Promise<ContributionCalendar | null> {
  "use cache";
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("[github] GITHUB_TOKEN is not set; hiding the contribution graph");
    cacheLife("minutes");
    return null;
  }
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const calendar = json.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) throw new Error(json.errors?.[0]?.message ?? "no calendar in response");
    cacheLife("hours");
    return calendar;
  } catch (error) {
    console.error("[github] failed to load contributions:", error);
    // Retry soon instead of hiding the graph for a full hour.
    cacheLife("minutes");
    return null;
  }
}
