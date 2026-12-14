import type { ReactNode } from "react";
import type { Localized } from "@/i18n";

// Everything personal lives here. Edit this file to fill in the site.

export type SocialIcon = "x" | "github" | "linkedin" | "website" | "email";

export type Profile = {
  /** Public URL of the site, used for canonical links and the sitemap. */
  siteUrl: string;
  name: string;
  /** File in /public: a square photo (png/jpg/webp) or svg. */
  avatar: string;
  title: Localized;
  location: Localized;
  email: string;
  /** Remove to hide the Pronouns field. */
  pronouns?: Localized;
  /** Plain-text summary for search engines and link previews. */
  description: Localized;
  bio: Localized<ReactNode>;
  /** GitHub login the Contribution graph is drawn from. */
  githubUsername: string;
  socials: { label: string; href: string; icon: SocialIcon }[];
  /**
   * `icon` is a file name in /public/icons (without .svg), taken from devicon.dev.
   * Set `invertOnDark` for black logos so they stay visible in dark mode.
   */
  techStack: { name: string; icon: string; invertOnDark?: boolean }[];
};

export const profile: Profile = {
  siteUrl: "https://ninhhaidang.com",
  name: "Ninh Hải Đăng",
  avatar: "/avatar.jpg",
  title: { vi: "Kỹ sư Viễn thám", en: "Remote Sensing Engineer" },
  location: { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" },
  email: "ninhhaidangg@gmail.com",
  description: {
    vi: "Kỹ sư viễn thám làm việc với ảnh vệ tinh quang học và radar, từ xử lý ảnh gốc đến bản đồ và số liệu đã đánh giá độ chính xác.",
    en: "Remote sensing engineer working with optical and radar satellite imagery, from raw-image processing to maps and figures with assessed accuracy.",
  },
  bio: {
    vi: "Tôi làm viễn thám với ảnh quang học và radar cho mọi loại bài toán, từ xử lý ảnh đến bản đồ, số liệu và hệ thống cảnh báo.",
    en: "I do remote sensing with optical and radar imagery for any kind of problem, from image processing to maps, statistics and alert systems.",
  },
  githubUsername: "ninhhaidang",
  socials: [
    { label: "GitHub", href: "https://github.com/ninhhaidang", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ninhhaidang/", icon: "linkedin" },
    { label: "X", href: "https://x.com/ninhhaidang", icon: "x" },
    { label: "Email", href: "mailto:ninhhaidangg@gmail.com", icon: "email" },
  ],
  // Code-driven tools first, then desktop software by how often it's used (ENVI, Metashape occasional).
  techStack: [
    { name: "Google Earth Engine", icon: "googleearthengine" },
    { name: "openEO", icon: "openeo" },
    { name: "Python", icon: "python" },
    { name: "scikit-learn", icon: "scikitlearn" },
    { name: "NumPy", icon: "numpy" },
    { name: "Git", icon: "git" },
    { name: "ESA SNAP", icon: "esasnap" },
    { name: "QGIS", icon: "qgis" },
    { name: "ArcGIS Pro", icon: "arcgis" },
    { name: "RustGIS", icon: "rustgis" },
    { name: "ENVI", icon: "envi" },
    { name: "Metashape", icon: "metashape" },
  ],
};
