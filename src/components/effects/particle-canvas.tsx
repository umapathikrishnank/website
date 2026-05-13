"use client";

import { useEffect, useRef } from "react";

const CYAN = { r: 0, g: 200, b: 220 };
const VIOLET = { r: 140, g: 80, b: 220 };

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: typeof CYAN;
  alpha: number;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COUNT = 72;
    const CONNECTION_DIST = 130;
    let W = 0;
    let H = 0;
    let animId = 0;
    let isDark = true;

    const particles: Particle[] = [];

    function resize() {
      if (!canvas) return;
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * devicePixelRatio;
      canvas.height = H * devicePixelRatio;
      ctx!.scale(devicePixelRatio, devicePixelRatio);
    }

    function checkTheme() {
      isDark = !document.documentElement.classList.contains("light");
    }

    function spawn(): Particle {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: lerp(1, 2.5, Math.random()),
        color: Math.random() > 0.5 ? CYAN : VIOLET,
        alpha: lerp(0.25, 0.55, Math.random()),
      };
    }

    function init() {
      resize();
      checkTheme();
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) particles.push(spawn());
    }

    function draw() {
      if (!canvas) return;
      ctx!.clearRect(0, 0, W, H);
      const alphaScale = isDark ? 1 : 0.45;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.color.r},${p.color.g},${p.color.b},${p.alpha * alphaScale})`;
        ctx!.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const lineAlpha = (1 - dist / CONNECTION_DIST) * 0.18 * alphaScale;
            const r = Math.round((p.color.r + q.color.r) / 2);
            const g2 = Math.round((p.color.g + q.color.g) / 2);
            const b = Math.round((p.color.b + q.color.b) / 2);
            ctx!.beginPath();
            ctx!.moveTo(p.x, p.y);
            ctx!.lineTo(q.x, q.y);
            ctx!.strokeStyle = `rgba(${r},${g2},${b},${lineAlpha})`;
            ctx!.lineWidth = 0.8;
            ctx!.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(() => {
      resize();
    });
    ro.observe(canvas);

    const mo = new MutationObserver(() => {
      checkTheme();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    init();
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
