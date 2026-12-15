import type { Localized } from "@/i18n";

// Projects shown on Home, in this order. Each one also needs
// src/content/projects/<slug>/vi.mdx and en.mdx for its detail page.

export type Project = {
  /** URL segment: /projects/<slug>. Lowercase letters, digits and dashes. */
  slug: string;
  name: string;
  /** One sentence, shown on the card and used as the page description. */
  summary: Localized;
  /** Free text, e.g. "2025" or "2024–2025". */
  year: string;
  /** Work done inside a company, with no public code or demo; shown as a quiet label beside the year. */
  internal?: true;
  tech: string[];
  /** Remove for projects with nothing public to link to. */
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "forest-monitoring-system",
    name: "Forest Monitoring System",
    summary: {
      vi: "Hệ thống phát hiện mất rừng chu kỳ 15 ngày từ ảnh Sentinel-2 cho 7 tỉnh, precision cảnh báo tăng từ 75% lên 97%.",
      en: "A 15-day forest-loss detection system from Sentinel-2 imagery for 7 provinces, raising alert precision from 75% to 97%.",
    },
    year: "2025–2026",
    internal: true,
    tech: ["Google Earth Engine", "JavaScript", "Sentinel-2", "openEO"],
  },
  {
    slug: "s1-forest-loss",
    name: "S1 Forest Loss",
    summary: {
      vi: "Cảnh báo mất rừng bằng radar Sentinel-1 tại Ba Tơ, Quảng Ngãi, từ 117 ảnh của một năm, tiền xử lý bằng ESA SNAP.",
      en: "Sentinel-1 radar forest-loss alerts for Ba To, Quang Ngai, from a year of 117 scenes preprocessed in ESA SNAP.",
    },
    year: "2026",
    internal: true,
    tech: ["Sentinel-1", "ESA SNAP", "Python", "numpy", "xarray", "pytest"],
  },
  {
    slug: "dancing-with-the-sars",
    name: "Dancing with the SARs",
    summary: {
      vi: "NASA Space Apps Challenge 2026: phát hiện biến động và lập bản đồ lớp phủ Hưng Yên chỉ từ ảnh radar NISAR.",
      en: "NASA Space Apps Challenge 2026: change detection and land-cover mapping of Hung Yen from NISAR radar alone.",
    },
    year: "2026",
    tech: ["Python", "NISAR", "scikit-learn", "React", "MapLibre", "Docker"],
    links: [
      { label: "Demo", href: "https://dwts.ninhhaidang.com" },
      { label: "GitHub", href: "https://github.com/ninhhaidang/ns05005-dancing-with-the-sars" },
    ],
  },
  {
    slug: "lstfill",
    name: "lstfill",
    summary: {
      vi: "Package Python lấp dữ liệu nhiệt độ bề mặt đất MODIS bị mây che, giảm RMSE so với phương pháp cũ ở cả 4 kênh.",
      en: "A Python package that fills cloud gaps in MODIS land surface temperature, lowering RMSE over the old method on all 4 channels.",
    },
    year: "2026",
    tech: ["Python", "MODIS", "xarray", "pytest", "GitHub Actions"],
  },
  {
    slug: "remote-sensing-skills",
    name: "remote-sensing-skills",
    summary: {
      vi: "Bộ 17 Agent Skills giữ AI agent làm nghiên cứu viễn thám theo quy trình tái lập được, từ kế hoạch đến bài báo.",
      en: "17 Agent Skills that hold AI agents to a reproducible remote sensing research workflow, from plan to paper.",
    },
    year: "2026",
    tech: ["Python", "Agent Skills", "Claude Code"],
    links: [{ label: "GitHub", href: "https://github.com/ninhhaidang/remote-sensing-skills" }],
  },
  {
    slug: "camau-shoreline",
    name: "Cà Mau Land & Shoreline",
    summary: {
      vi: "Phân tích biến động sử dụng đất Cà Mau 2014–2023 và xói lở bờ biển 2019–2025 từ ảnh vệ tinh, chỉ ra các vùng cần ưu tiên can thiệp.",
      en: "An analysis of Ca Mau's land-use change over 2014–2023 and coastal erosion over 2019–2025 from satellite imagery, pointing to the areas most in need of intervention.",
    },
    year: "2026",
    internal: true,
    tech: ["Python", "Sentinel-2", "RLCMS", "Google Earth Engine", "GDAL", "geopandas"],
  },
];
