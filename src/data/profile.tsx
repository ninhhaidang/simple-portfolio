import type { ReactNode } from "react";
import type { Localized } from "@/i18n";

// Everything personal lives here. Edit this file to fill in the site.

export type SocialIcon = "x" | "github" | "linkedin" | "website" | "email";

export type Profile = {
  /** Public URL of the site, used for canonical links and the sitemap. */
  siteUrl: string;
  name: string;
  /** File in /public. Replace /avatar.svg with your own photo (png/jpg/webp). */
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
  avatar: "/avatar.svg",
  title: { vi: "Kỹ sư Viễn thám", en: "Remote Sensing Engineer" },
  location: { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" },
  email: "ninhhaidangg@gmail.com",
  description: {
    vi: "Kỹ sư viễn thám xây dựng hệ thống giám sát mất rừng từ ảnh vệ tinh quang học và radar (Sentinel-1, Sentinel-2, NISAR).",
    en: "Remote sensing engineer building forest-loss monitoring systems from optical and radar satellite imagery (Sentinel-1, Sentinel-2, NISAR).",
  },
  bio: {
    vi: (
      <>
        Tôi biến ảnh vệ tinh quang học (Sentinel&#8209;2) và radar
        (Sentinel&#8209;1, NISAR) thành{" "}
        <strong>bản đồ lớp phủ, bản đồ biến động và cảnh báo</strong> cho giám
        sát rừng, xói lở bờ biển và lớp phủ đất. Với ảnh SAR, tôi dùng ESA SNAP
        cho chuỗi tiền xử lý từ hiệu chỉnh bức xạ, nắn chỉnh địa hình đến lọc
        nhiễu đốm, rồi dùng ảnh đã xử lý để phát hiện biến động và phân loại lớp
        phủ. Tôi đánh giá độ chính xác bằng mẫu tham chiếu và kiểm định chéo
        theo khối không gian, và luôn ghi rõ kết quả còn hạn chế ở đâu.
      </>
    ),
    en: (
      <>
        I turn optical (Sentinel&#8209;2) and radar (Sentinel&#8209;1, NISAR)
        imagery into <strong>land-cover maps, change maps and alerts</strong> for
        forest monitoring, coastal erosion and land cover. For SAR, I run the
        preprocessing chain in ESA SNAP, from radiometric calibration and terrain
        correction to speckle filtering, then use the result for change detection
        and land-cover classification. I assess accuracy against reference
        samples with spatial cross-validation, and I state where results fall
        short.
      </>
    ),
  },
  githubUsername: "ninhhaidang",
  socials: [
    { label: "GitHub", href: "https://github.com/ninhhaidang", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ninhhaidang/", icon: "linkedin" },
    { label: "X", href: "https://x.com/ninhhaidang", icon: "x" },
    { label: "Email", href: "mailto:ninhhaidangg@gmail.com", icon: "email" },
  ],
  // Grouped: imagery and GIS platforms, then the Python analysis stack, then tooling.
  techStack: [
    { name: "Google Earth Engine", icon: "googleearthengine" },
    { name: "QGIS", icon: "qgis" },
    { name: "GDAL", icon: "gdal" },
    { name: "Python", icon: "python" },
    { name: "NumPy", icon: "numpy" },
    { name: "scikit-learn", icon: "scikitlearn" },
    { name: "Docker", icon: "docker" },
    { name: "Git", icon: "git" },
    { name: "Claude Code", icon: "claude" },
  ],
};
