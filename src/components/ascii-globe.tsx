"use client";

import { useEffect, useRef } from "react";
import { frame, type Kind } from "@/lib/globe";

const COLOR: Record<Kind, string> = {
  " ": "",
  o: "text-muted-foreground/45",
  l: "text-foreground",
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
    let last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 50) return; // ~20 fps reads as a terminal, not a video
      last = now;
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
      className="shrink-0 self-center font-mono text-[9px] leading-[9px] sm:text-[10px] sm:leading-[10px] select-none"
      dangerouslySetInnerHTML={{ __html: initial }}
    />
  );
}
