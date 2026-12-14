"use client";

import { useEffect, useRef } from "react";
import { frame, type Kind } from "@/lib/globe";

const COLOR: Record<Kind, string> = {
  " ": "",
  o: "text-sky-700/45 dark:text-sky-300/35",
  l: "text-foreground",
  i: "text-sky-600 dark:text-sky-300",
  v: "text-rose-500 dark:text-rose-300",
  s: "text-emerald-600 dark:text-emerald-400",
  x: "font-bold text-emerald-600 dark:text-emerald-400",
  h: "font-bold text-rose-600 dark:text-rose-400",
};

const escape = (ch: string) => (ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch === "&" ? "&amp;" : ch);

// One <span> per run of same-kind cells, so the browser paints a few hundred nodes, not 1,300.
function html(t: number) {
  const { text, kind } = frame(t);
  return text
    .map((row, r) => {
      let out = "";
      for (let c = 0; c < row.length; ) {
        const k = kind[r][c];
        let run = "";
        while (c < row.length && kind[r][c] === k) run += escape(row[c++]);
        out += k === " " ? run : `<span class="${COLOR[k]}">${run}</span>`;
      }
      return out;
    })
    .join("\n");
}

const initial = html(0);

export function AsciiGlobe() {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pre = ref.current!;
    const start = performance.now();
    let raf = 0;
    // Every display frame: the coasts' partial glyphs only read as motion if they change in step with it.
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      pre.innerHTML = html((now - start) / 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <pre
      ref={ref}
      aria-hidden
      // Same frame on server and client; guards against last-digit trig differences between engines.
      suppressHydrationWarning
      className="shrink-0 self-center font-mono text-[8px] leading-[8px] sm:text-[9px] sm:leading-[9px] select-none"
      dangerouslySetInnerHTML={{ __html: initial }}
    />
  );
}
