"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { useRevealOnce } from "./useRevealOnce";

/**
 * Animates the first number inside a metric string ("76.1", "+13.6", "4 de 5", "127 s")
 * from 0 to its value when it scrolls into view; prefix/suffix text is kept as-is.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useRevealOnce(ref, !!reduce);
  const [display, setDisplay] = useState(value);

  const match = value.match(/-?\d+(?:[.,]\d+)?/);

  useEffect(() => {
    if (!match || reduce) return;
    const raw = match[0];
    const decimalSep = raw.includes(",") ? "," : ".";
    const decimals = raw.split(/[.,]/)[1]?.length ?? 0;
    const target = parseFloat(raw.replace(",", "."));
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + raw.length);

    // Off-screen elements keep the real value (nobody sees it); the count starts on first view.
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) =>
        setDisplay(`${prefix}${v.toFixed(decimals).replace(".", decimalSep)}${suffix}`),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {match && !reduce ? display : value}
    </span>
  );
}
