"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Everything that makes the page feel fluid, in one place:
 * - inertia scrolling (Lenis), including anchor links
 * - a scroll progress bar
 * - the hero easing back and fading as you scroll past it
 * - project images drifting inside their frames (parallax) and growing in
 * - a soft spotlight that follows the pointer over tiles
 * Turns itself off for people who ask for reduced motion.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- spotlight on hover (works with or without reduced motion) ----------
    const onPointer = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-spotlight]",
      );
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      target.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    if (reduce) {
      return () => window.removeEventListener("pointermove", onPointer);
    }

    // ---------- smooth scroll ----------
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      anchors: { offset: -56 },
    });

    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const shots = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const bar = document.querySelector<HTMLElement>(".progressBar");

    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);

      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const y = lenis.scroll;

      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

      if (hero) {
        const p = Math.min(1, Math.max(0, y / (hero.offsetHeight * 0.9)));
        hero.style.setProperty("--hero-p", p.toFixed(4));
      }

      for (const el of shots) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) continue;
        // -1 when the frame's centre is at the bottom of the screen, +1 at the top
        const t = 1 - (rect.top + rect.height / 2) / (vh / 2);
        const clamped = Math.max(-1, Math.min(1, t));
        el.style.setProperty("--par", clamped.toFixed(4));
        // grows from 0.9 to 1 while the frame comes up from the bottom edge
        const enter = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.6)));
        el.style.setProperty("--enter", enter.toFixed(4));
      }

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    root.classList.add("hasMotion");

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      root.classList.remove("hasMotion");
      window.removeEventListener("pointermove", onPointer);
    };
  }, [pathname]);

  return <div className="progressBar" aria-hidden="true" />;
}
