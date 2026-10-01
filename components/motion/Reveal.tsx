"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useRevealOnce } from "./useRevealOnce";

/**
 * Fades + lifts its children into view the first time they scroll into the viewport.
 * Respects the visitor's "reduce motion" setting (renders static).
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.45,
  y = 14,
  x = 0,
  scale = 1,
  className,
}: {
  children: ReactNode;
  /** Seconds — use for staggering siblings (e.g. index * 0.08). */
  delay?: number;
  duration?: number;
  /** Start offset in px (positive = enters from below). */
  y?: number;
  /** Start offset in px (negative = enters from the left). */
  x?: number;
  /** Start scale (e.g. 0.97 for images). */
  scale?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealOnce(ref, !!reduce);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      animate={shown ? { opacity: 1, y: 0, x: 0, scale: 1 } : { opacity: 0, y, x, scale }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
