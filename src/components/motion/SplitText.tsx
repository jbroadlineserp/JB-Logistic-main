import { motion, useInView } from "framer-motion";
import { createElement, useRef } from "react";
import { EASE } from "@/lib/motion";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Render a sub-string in italic gold. */
  highlight?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  highlight,
  as = "h2",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  // Tokenize while preserving the highlight as a single span
  const parts: { text: string; gold: boolean }[] = [];
  if (highlight && text.includes(highlight)) {
    const [before, after] = text.split(highlight);
    if (before) parts.push({ text: before, gold: false });
    parts.push({ text: highlight, gold: true });
    if (after) parts.push({ text: after, gold: false });
  } else {
    parts.push({ text, gold: false });
  }

  const words: { word: string; gold: boolean }[] = [];
  parts.forEach((p) => {
    p.text.split(/(\s+)/).forEach((w) => {
      if (w.length) words.push({ word: w, gold: p.gold });
    });
  });

  return createElement(
    as,
    { ref: ref as never, className, "aria-label": text },
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-block">
        {words.map((w, i) =>
          /^\s+$/.test(w.word) ? (
            <span key={i}> </span>
          ) : (
            <span key={i} className="inline-block overflow-hidden align-baseline pb-[0.12em]">
              <motion.span
                className={`inline-block ${w.gold ? "font-italic-gold" : ""}`}
                initial={{ y: "110%", opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{
                  duration: 0.9,
                  ease: EASE,
                  delay: delay + i * stagger,
                }}
              >
                {w.word}
              </motion.span>
            </span>
          ),
        )}
      </span>
    </>,
  );
}