"use client";

import { useEffect, useState, type RefObject } from "react";

/** Bottom margin (px) — an element counts as "in view" once this much of it has scrolled past the fold. */
const EDGE = 60;

/**
 * True once the element has been inside the viewport; never flips back.
 * Uses IntersectionObserver plus a position check on scroll/resize/load, so a
 * sudden jump (anchor link, table of contents, "back" navigation) can't leave
 * content hidden — IntersectionObserver alone occasionally misses those.
 */
export function useRevealOnce(ref: RefObject<HTMLElement | null>, disabled = false): boolean {
  const [shown, setShown] = useState(disabled);

  useEffect(() => {
    if (disabled || shown) return;
    const el = ref.current;
    if (!el) return;

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setShown(true);
      cleanup();
    };
    const isInView = () => {
      const r = el.getBoundingClientRect();
      // At the very bottom of the page nothing more can scroll past the fold: reveal what's visible.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const edge = atBottom ? 0 : EDGE;
      return r.bottom > 0 && r.top < window.innerHeight - edge && r.width > 0;
    };

    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && reveal(),
      { rootMargin: `0px 0px -${EDGE}px 0px`, threshold: 0 }
    );
    io.observe(el);

    let raf = 0;
    const check = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (isInView()) reveal();
      });
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    window.addEventListener("load", check);
    // Elements already on screen when the page (re)hydrates — checked synchronously:
    // in a background tab requestAnimationFrame is paused and would never run.
    if (isInView()) reveal();
    // Re-check when a background tab becomes visible (observers are paused while hidden).
    document.addEventListener("visibilitychange", check);

    function cleanup() {
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.removeEventListener("load", check);
      document.removeEventListener("visibilitychange", check);
      if (raf) cancelAnimationFrame(raf);
    }
    return cleanup;
  }, [ref, disabled, shown]);

  return shown;
}
