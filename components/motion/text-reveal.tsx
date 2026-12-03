"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  wordDelay?: number;
  /** "whileInView" (default) reveals as the element scrolls into view —
   * right for in-page headings. "mount" reveals immediately on mount via
   * `animate`, for content already visible at load (e.g. the Hero H1),
   * where whileInView's IntersectionObserver can race with sibling layout
   * animations and never fire for the very first word. */
  trigger?: "whileInView" | "mount";
  /** Highlights the last N words in `accentClassName` (default cyan) — the
   * "one accent word to close the headline" pattern. */
  accentLastWords?: number;
  accentClassName?: string;
}

/**
 * Word-by-word blur-to-focus reveal. Each word animates independently so
 * the effect reads as text materializing rather than a simple fade.
 */
export function TextReveal({
  text,
  className,
  as = "h2",
  delay = 0,
  wordDelay = 0.06,
  trigger = "whileInView",
  accentLastWords = 0,
  accentClassName = "text-quantum-cyan",
}: TextRevealProps) {
  const words = text.split(" ");
  const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p } as const;
  const Tag = tags[as];

  return (
    <Tag className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => {
        const animationProps =
          trigger === "mount"
            ? {
                initial: { opacity: 0, y: 24, filter: "blur(10px)" },
                animate: { opacity: 1, y: 0, filter: "blur(0px)" },
              }
            : {
                initial: { opacity: 0, y: 24, filter: "blur(10px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true, margin: "-10%" },
              };
        const isAccent = accentLastWords > 0 && i >= words.length - accentLastWords;
        return (
          <motion.span
            key={`${word}-${i}`}
            {...animationProps}
            transition={{
              duration: 0.7,
              delay: delay + i * wordDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn("mr-[0.28em] inline-block will-change-transform", isAccent && accentClassName)}
          >
            {word}
          </motion.span>
        );
      })}
    </Tag>
  );
}
