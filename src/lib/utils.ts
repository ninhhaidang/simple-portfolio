export { cn } from "cn"

// Keeps names like "Sentinel-2" on one line; display only, so data and metadata keep the plain hyphen.
export const noBreakHyphen = (text: string) => text.replace(/(?<=\w)-(?=\d)/g, "‑")
