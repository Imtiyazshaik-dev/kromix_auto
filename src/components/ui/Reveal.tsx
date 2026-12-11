"use client";
import { createElement, useEffect, useRef, ElementType } from "react";

interface Props {
  as?: ElementType;
  className?: string;
  children: string;
  delay?: number; // seconds, added before the first line starts
  id?: string;
}

/**
 * Masked line-by-line reveal. Every word sits in an overflow-hidden mask and
 * slides up from below its baseline. Words on the same visual line share a
 * delay, and each following line starts 80ms later. Plays once only.
 */
export default function Reveal({ as = "p", className, children, delay = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const play = () => {
      let line = -1;
      let lastTop = -9999;
      el.querySelectorAll<HTMLElement>("[data-w]").forEach(w => {
        const top = w.offsetTop;
        if (Math.abs(top - lastTop) > 4) { line += 1; lastTop = top; }
        w.style.setProperty("--d", `${delay + line * 0.08}s`);
      });
      el.setAttribute("data-in", "");
    };
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { play(); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  const words = children.split(" ").filter(Boolean);
  return createElement(
    as,
    { ref, className, id },
    words.map((w, i) => (
      <span key={i}>
        <span className="rv-w" data-w><span className="rv-i">{w}</span></span>
        {i < words.length - 1 ? " " : null}
      </span>
    ))
  );
}