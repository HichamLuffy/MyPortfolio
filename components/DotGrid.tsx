"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient background: a quiet dot grid (like a design canvas) whose dots drift away from the
 * cursor. One canvas, one rAF loop that sleeps when the pointer is idle, no dependencies.
 * With prefers-reduced-motion or on touch-only devices it renders once and stays static.
 */
const SPACING = 30;
const RADIUS = 150;
const PUSH = 9;

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    const target = { x: -9999, y: -9999 };
    const eased = { x: -9999, y: -9999 };
    let lastMove = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const r2 = RADIUS * RADIUS;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = i * SPACING;
          let y = j * SPACING;
          const dx = x - eased.x;
          const dy = y - eased.y;
          const d2 = dx * dx + dy * dy;
          let size = 1;
          let alpha = 0.4;
          if (d2 < r2) {
            const d = Math.sqrt(d2) || 1;
            const t = 1 - d / RADIUS;
            const lift = t * t;
            x += (dx / d) * lift * PUSH;
            y += (dy / d) * lift * PUSH;
            size = 1 + lift * 1.3;
            alpha = 0.4 + lift * 0.5;
          }
          ctx.fillStyle = alpha > 0.42 ? `rgba(47,75,216,${alpha})` : `rgba(86,96,116,${alpha})`;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    };

    const tick = () => {
      eased.x += (target.x - eased.x) * 0.14;
      eased.y += (target.y - eased.y) * 0.14;
      draw();
      const settled = Math.abs(target.x - eased.x) < 0.3 && Math.abs(target.y - eased.y) < 0.3;
      if (settled && performance.now() - lastMove > 400) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (eased.x < -9000) {
        eased.x = e.clientX;
        eased.y = e.clientY;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      lastMove = performance.now();
      start();
    };

    const onLeave = () => {
      target.x = -9999;
      target.y = -9999;
      eased.x = -9999;
      eased.y = -9999;
      draw();
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        running = false;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const interactive = !motion.matches && finePointer.matches;
    if (interactive) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
