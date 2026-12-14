export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// Vietnamese is served at the root, English under /en (see src/proxy.ts).
export const localePath = (lang: Locale, path: string) =>
  lang === "vi" ? path : path === "/" ? "/en" : `/en${path}`;

export const alternates = (lang: Locale, path: string) => ({
  canonical: localePath(lang, path),
  languages: {
    vi: localePath("vi", path),
    en: localePath("en", path),
    "x-default": localePath("vi", path),
  },
});

export const dict = {
  vi: {
    nav: { home: "Trang chủ", about: "Giới thiệu" },
    toggleTheme: "Đổi giao diện sáng/tối",
    location: "Địa điểm",
    pronouns: "Danh xưng",
    techStack: "Công nghệ",
    projects: "Dự án",
    contributions: "đóng góp",
    contributionTitle: (count: number, date: string) =>
      `${count} đóng góp ngày ${date.split("-").reverse().join("/")}`,
    month: (m: number) => `T${m + 1}`,
    less: "Ít",
    more: "Nhiều",
    notFound: "Không tìm thấy trang này.",
    backHome: "Về trang chủ",
    close: "Đóng",
    footer: "Bạn đang làm một bài toán viễn thám? Gửi email cho tôi:",
  },
  en: {
    nav: { home: "Home", about: "About" },
    toggleTheme: "Toggle light/dark theme",
    location: "Location",
    pronouns: "Pronouns",
    techStack: "Tech stack",
    projects: "Projects",
    contributions: "contributions",
    contributionTitle: (count: number, date: string) =>
      `${count} contribution${count === 1 ? "" : "s"} on ${date}`,
    month: (m: number) =>
      new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(
        Date.UTC(2000, m, 1),
      ),
    less: "Less",
    more: "More",
    notFound: "This page could not be found.",
    backHome: "Back home",
    close: "Close",
    footer: "Working on a remote sensing problem? Email me:",
  },
} satisfies Localized<unknown>;
