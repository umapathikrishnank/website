"use client";

import { useEffect, useRef } from "react";

// How long (ms) a trail point lives before expiring
const POINT_TTL = 320;
const BOLT_SEGS = 7;

// Zenitsu thunder palette: white core → yellow → gold → amber edge
const ZENITSU = {
  core: "rgba(255, 255, 220,",    // near-white
  yellow: "rgba(255, 230, 30,",   // electric yellow
  gold: "rgba(255, 185, 0,",      // gold mid
  amber: "rgba(255, 120, 0,",     // amber tail
};

function jaggedLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  spread: number,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return;

  const nx = -dy / len;
  const ny = dx / len;

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  for (let i = 1; i < BOLT_SEGS; i++) {
    const t = i / BOLT_SEGS;
    const offset = (Math.random() - 0.5) * spread;
    ctx.lineTo(x1 + dx * t + nx * offset, y1 + dy * t + ny * offset);
  }
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const canvas = canvasRef.current;
    const dot = dotRef.current;
    if (!canvas || !dot) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    // Each point stores position + timestamp
    const history: { x: number; y: number; t: number }[] = [];
    let mouseX = -500;
    let mouseY = -500;
    let visible = false;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      history.unshift({ x: mouseX, y: mouseY, t: performance.now() });
    };

    const onLeave = () => { visible = false; };
    const onEnter = () => { visible = true; };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = performance.now();

      // Expire old points — trail vanishes when mouse stops
      while (history.length > 0 && now - history[history.length - 1].t > POINT_TTL) {
        history.pop();
      }

      if (history.length > 1) {
        for (let i = 0; i < history.length - 1; i++) {
          // Age-based fade: older = more transparent
          const age = (now - history[i].t) / POINT_TTL;   // 0 (fresh) → 1 (expired)
          const ageFade = 1 - age;

          // Position fade: 1 at head → 0 at tail
          const posFade = 1 - i / history.length;

          const alpha = posFade * ageFade;
          if (alpha < 0.01) continue;

          const spread = (1 - posFade) * 16 + 3;
          const width = posFade * 2.4 + 0.6;

          // Pick color band: white-yellow at head, gold-amber at tail
          let color: string;
          if (i < 3)      color = ZENITSU.core;
          else if (i < 8) color = ZENITSU.yellow;
          else if (i < 16) color = ZENITSU.gold;
          else             color = ZENITSU.amber;

          ctx.lineCap = "round";
          ctx.lineWidth = width;
          ctx.strokeStyle = `${color} ${alpha * 0.92})`;
          ctx.shadowColor = ZENITSU.yellow + " 1)";
          ctx.shadowBlur = 14 * posFade * ageFade;

          jaggedLine(ctx, history[i].x, history[i].y, history[i + 1].x, history[i + 1].y, spread);

          // Bright white core on the freshest segments
          if (i < 4) {
            ctx.lineWidth = width * 0.35;
            ctx.strokeStyle = `${ZENITSU.core} ${alpha * 0.7})`;
            ctx.shadowBlur = 5;
            jaggedLine(ctx, history[i].x, history[i].y, history[i + 1].x, history[i + 1].y, spread * 0.25);
          }
        }
        ctx.shadowBlur = 0;
      }

      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
      dot.style.opacity = visible ? "1" : "0";

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998]"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Cursor dot — Zenitsu yellow */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 transition-opacity duration-150"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "rgb(255, 220, 20)",
          boxShadow: "0 0 6px rgba(255,220,20,0.9), 0 0 16px rgba(255,180,0,0.6)",
          willChange: "transform",
        }}
      />
    </>
  );
}
