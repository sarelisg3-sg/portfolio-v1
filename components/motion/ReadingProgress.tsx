"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Thin accent line under the navbar that fills as the visitor reads the page. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-16 left-0 right-0 z-30 h-0.5 origin-left bg-[var(--accent)]"
      style={{ scaleX: reduce ? scrollYProgress : scaleX }}
    />
  );
}
