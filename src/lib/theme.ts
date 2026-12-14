// Self-contained so it can also be inlined as a <script> (see themeScript).
export function applyTheme() {
  try {
    const t = localStorage.getItem("theme");
    const dark = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  } catch {}
}

// Runs before first paint so a dark-mode visitor never sees a light flash.
export const themeScript = `(${applyTheme})()`;
