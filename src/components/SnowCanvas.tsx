import { useEffect, useRef } from "react";
import { getCurrentSeason } from "../data/pages";

interface Flake {
  x: number;
  y: number;
  size: number;
  isCrystal: boolean;
  isStar: boolean;
  speedY: number;
  drift: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  twinkleFreq: number;
  alpha: number;
  colorIndex: number;
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const season = getCurrentSeason();
  const enabled = season === "winter" || season === "christmas";

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const flakes: Flake[] = [];
    const darkColors = ["#ffffff", "#e0f2fe", "#bae6fd", "#f0f9ff", "#7dd3fc"];
    const lightColors = ["#38bdf8", "#7dd3fc", "#0284c7", "#0ea5e9", "#ffffff"];

    function resize() {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const count = Math.min(240, Math.max(130, Math.floor((w * h) / 7800)));

    function createFlake(randomY: boolean): Flake {
      const layer = Math.random();
      const isStar = layer > 0.93;
      const isCrystal = !isStar && layer > 0.78;
      const size = isStar ? 2 : isCrystal ? 2 : layer < 0.42 ? 2 : layer < 0.78 ? 3 : 4;
      const speedY = (0.38 + layer * 1.35) * (0.85 + Math.random() * 0.35);
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -12 - Math.random() * 26,
        size,
        isCrystal,
        isStar,
        speedY,
        drift: (Math.random() - 0.32) * 0.62,
        swayAmp: 0.35 + Math.random() * 0.85,
        swayFreq: 0.008 + Math.random() * 0.017,
        phase: Math.random() * Math.PI * 2,
        twinkleFreq: 0.025 + Math.random() * 0.035,
        alpha: 0.36 + layer * 0.6,
        colorIndex: Math.floor(Math.random() * darkColors.length),
      };
    }

    for (let i = 0; i < count; i++) flakes.push(createFlake(true));

    let tick = 0;
    let lastTime = performance.now();
    let rafId = 0;

    function frame(nowTime: number) {
      if (!ctx) return;
      const dt = Math.min(2.2, Math.max(0.2, (nowTime - lastTime) / 16.667));
      lastTime = nowTime;
      tick += dt;

      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.classList.contains("light");
      const palette = isLight ? lightColors : darkColors;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        f.x += (f.drift + Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp) * dt;

        if (f.y > h + 16) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -16) f.x = w + 12;
        else if (f.x > w + 16) f.x = -12;

        const twinkle = 0.78 + 0.22 * Math.sin(tick * f.twinkleFreq + f.phase);
        ctx.globalAlpha = Math.min(1, f.alpha * twinkle);
        ctx.fillStyle = palette[f.colorIndex];

        const px = Math.round(f.x);
        const py = Math.round(f.y);
        const s = f.size;

        if (f.isStar) {
          ctx.fillRect(px, py - s, s, s * 3);
          ctx.fillRect(px - s, py, s * 3, s);
          ctx.fillRect(px - s, py - s, s, s);
          ctx.fillRect(px + s, py - s, s, s);
          ctx.fillRect(px - s, py + s, s, s);
          ctx.fillRect(px + s, py + s, s, s);
        } else if (f.isCrystal) {
          ctx.fillRect(px, py - s, s, s * 3);
          ctx.fillRect(px - s, py, s * 3, s);
        } else {
          ctx.fillRect(px, py, s, s);
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      id="mc-snow-canvas"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
