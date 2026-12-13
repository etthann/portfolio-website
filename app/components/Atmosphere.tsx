"use client";

import { useEffect, useRef } from "react";

/**
 * Embers and black flakes drifting up the page, plus a red glow that follows
 * the pointer. Drawn on one fixed canvas; switches itself off for reduced motion
 * and pauses while the tab is hidden.
 */

type Mote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  max: number;
  spin: number;
  angle: number;
  kind: "ember" | "flake";
};

export default function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    if (!canvas || !glow) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const motes: Mote[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (fresh = false): Mote => {
      const flake = Math.random() < 0.38;
      const max = 420 + Math.random() * 520;
      return {
        x: Math.random() * width,
        y: fresh ? Math.random() * height : height + 20,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.25 + Math.random() * (flake ? 0.45 : 0.8)),
        size: flake ? 2 + Math.random() * 4.5 : 0.6 + Math.random() * 1.8,
        life: fresh ? Math.random() * max : 0,
        max,
        spin: (Math.random() - 0.5) * 0.03,
        angle: Math.random() * Math.PI,
        kind: flake ? "flake" : "ember",
      };
    };

    const count = () => Math.round(Math.min(90, (width * height) / 18000));

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      const t = performance.now() / 1000;
      const light = document.documentElement.dataset.mode === "light";

      while (motes.length < count()) motes.push(spawn(motes.length < 10));

      for (let i = motes.length - 1; i >= 0; i -= 1) {
        const m = motes[i];
        m.life += 1;
        m.x += m.vx + Math.sin(t * 0.7 + i) * 0.18;
        m.y += m.vy;
        m.angle += m.spin;
        const fade = Math.sin(Math.PI * Math.min(1, m.life / m.max));

        if (m.kind === "ember") {
          const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.size * 5);
          if (light) {
            g.addColorStop(0, `rgba(255, 248, 220, ${0.95 * fade})`);
            g.addColorStop(0.35, `rgba(240, 190, 70, ${0.4 * fade})`);
            g.addColorStop(1, "rgba(240, 190, 70, 0)");
          } else {
            g.addColorStop(0, `rgba(255, 92, 64, ${0.9 * fade})`);
            g.addColorStop(0.35, `rgba(200, 20, 20, ${0.35 * fade})`);
            g.addColorStop(1, "rgba(120, 0, 0, 0)");
          }
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size * 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // devil mode: a torn black shard with a red edge
          ctx.save();
          ctx.translate(m.x, m.y);
          ctx.rotate(m.angle);
          ctx.beginPath();
          ctx.moveTo(-m.size, -m.size * 0.4);
          ctx.lineTo(m.size * 0.2, -m.size);
          ctx.lineTo(m.size, m.size * 0.3);
          ctx.lineTo(-m.size * 0.3, m.size * 0.8);
          ctx.closePath();
          // in light mode the shards turn into slivers of white light
          ctx.fillStyle = light
            ? `rgba(255, 253, 245, ${0.8 * fade})`
            : `rgba(6, 4, 4, ${0.85 * fade})`;
          ctx.strokeStyle = light
            ? `rgba(200, 150, 40, ${0.6 * fade})`
            : `rgba(214, 38, 38, ${0.55 * fade})`;
          ctx.lineWidth = 0.6;
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        if (m.life > m.max || m.y < -30) motes.splice(i, 1);
      }

      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      glow.style.opacity = "1";
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!reduce.matches) {
        running = true;
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    if (!reduce.matches) frame = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="motes" aria-hidden="true" />
      <div ref={glowRef} className="cursorGlow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
    </>
  );
}
