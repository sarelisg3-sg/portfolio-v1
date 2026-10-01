"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Sticky "on this page" nav — highlights the section currently in view. */
export function ProjectToc({
  headings,
  label,
}: {
  headings: { id: string; text: string }[];
  label: string;
}) {
  const [active, setActive] = useState<string>(headings[0]?.id ?? "");
  const reduce = useReducedMotion();

  useEffect(() => {
    // Active = last heading whose top has scrolled past the sticky-header line.
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = 120;
      let current = headings[0]?.id ?? "";
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= line) current = h.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [headings]);

  if (headings.length < 3) return null;

  return (
    <nav aria-label={label} className="text-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)] mb-3">
        {label}
      </p>
      <ol className="space-y-2 border-l border-[var(--border)]">
        {headings.map((h) => (
          <li key={h.id} className="relative">
            {/* The accent bar glides between sections instead of jumping. */}
            {active === h.id && (
              <motion.span
                layoutId="toc-indicator"
                aria-hidden="true"
                className="absolute -left-px top-0 bottom-0 w-0.5 bg-[var(--accent)]"
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 36 }}
              />
            )}
            <a
              href={`#${h.id}`}
              className={`block pl-4 leading-snug transition-colors ${
                active === h.id
                  ? "text-[var(--foreground)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
