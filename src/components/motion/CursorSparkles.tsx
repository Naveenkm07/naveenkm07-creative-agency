"use client";

import * as React from "react";

/**
 * Decorative cursor sparkle effect rendered on a fixed canvas.
 *
 * Accessibility:
 * - Disabled automatically for users who prefer reduced motion.
 * - Canvas is `pointer-events: none` so it doesn't block interaction.
 */
export function CursorSparkles() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const rafRef = React.useRef<number | null>(null);
  const particlesRef = React.useRef<Particle[]>([]);
  const reduceMotion = usePrefersReducedMotion();

  React.useEffect(() => {
    if (reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const spawn = (x: number, y: number) => {
      particlesRef.current.push(new Particle(x, y));
    };

    const onMove = (e: MouseEvent) => {
      spawn(e.clientX, e.clientY);
    };

    const onTouch = (e: TouchEvent) => {
      for (const t of Array.from(e.touches)) {
        spawn(t.clientX, t.clientY);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current.forEach((p: Particle) => p.update(ctx));
      particlesRef.current = particlesRef.current.filter(
        (p: Particle) => p.life > 0
      );
      rafRef.current = window.requestAnimationFrame(tick);
    };

    resize();
    tick();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ width: "100%", height: "100%" }}
      aria-hidden="true"
    />
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);

    update();
    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return reduced;
}

const sparkleConfig = {
  size: 4,
  baseLife: 60,
  velocityX: 0.12,
  color: "#F58E18",
};

class Particle {
  public life: number;
  private readonly maxLife: number;
  private vx: number;
  private vy: number;
  private x: number;
  private y: number;

  constructor(x: number, y: number) {
    this.maxLife = Math.floor(
      Math.random() * (sparkleConfig.baseLife / 2) + sparkleConfig.baseLife / 2
    );
    this.life = this.maxLife;
    this.vx = (Math.random() < 0.5 ? -1 : 1) * sparkleConfig.velocityX;
    this.vy = -0.4 + Math.random() * -1;
    this.x = x;
    this.y = y;
  }

  update(ctx: CanvasRenderingContext2D) {
    this.x += this.vx;
    this.y += this.vy;

    // Slight randomness to create a more organic trail.
    this.vx += (Math.random() < 0.5 ? -1 : 1) * (2 / 75);
    this.vy -= Math.random() / 600;

    this.life -= 1;

    const progress = 1 - this.life / this.maxLife;
    const scale = 0.2 + progress;

    ctx.fillStyle = sparkleConfig.color;
    ctx.strokeStyle = sparkleConfig.color;

    ctx.beginPath();
    ctx.arc(
      this.x - (sparkleConfig.size / 2) * scale,
      this.y - sparkleConfig.size / 2,
      sparkleConfig.size * scale,
      0,
      Math.PI * 2
    );
    ctx.stroke();
    ctx.fill();
    ctx.closePath();
  }
}
