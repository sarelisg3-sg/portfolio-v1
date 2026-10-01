"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useRevealOnce } from "./useRevealOnce";

/** Section heading: fades in from the left and draws a short accent rule underneath. */
export function AnimatedH2({ id, children }: { id: string; children?: ReactNode }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealOnce(ref, !!reduce);

  if (reduce) {
    return (
      <h2 id={id} className="scroll-mt-24">
        {children}
      </h2>
    );
  }
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={shown ? "show" : "hidden"}
      transition={{ staggerChildren: 0.12 }}
    >
      <motion.h2
        id={id}
        className="scroll-mt-24 !mb-3"
        variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.h2>
      <motion.span
        aria-hidden="true"
        className="block h-0.5 w-10 rounded-full bg-[var(--accent)] mb-6 origin-left"
        variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1 } }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}
