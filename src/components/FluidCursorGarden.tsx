import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  life: number;
  maxLife: number;
  kind: "petal" | "mote";
  tone: string;
  stroke: string;
  phase: number;
}

const PETAL_TONES = [
  { fill: "rgba(255, 255, 255, 0.88)", stroke: "rgba(182, 222, 204, 0.6)" },
  { fill: "rgba(248, 236, 241, 0.85)", stroke: "rgba(216, 198, 206, 0.55)" },
  { fill: "rgba(230, 248, 239, 0.85)", stroke: "rgba(154, 204, 182, 0.55)" },
];

export function FluidCursorGarden() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: PetalParticle[] = [];
    const pointer = {
      x: width / 2,
      y: height / 2,
      smoothX: width / 2,
      smoothY: height / 2,
      lastSpawnX: width / 2,
      lastSpawnY: height / 2,
      active: false,
    };

    const spawnPetal = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      kind: "petal" | "mote" = "petal"
    ) => {
      if (particles.length > 90) {
        particles.shift();
      }
      const palette =
        PETAL_TONES[Math.floor(Math.random() * PETAL_TONES.length)];
      particles.push({
        x,
        y,
        vx,
        vy,
        size:
          kind === "petal"
            ? 5.5 + Math.random() * 5.5
            : 1.5 + Math.random() * 2.2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.045,
        life: 0,
        maxLife: kind === "petal" ? 68 + Math.random() * 34 : 45 + Math.random() * 25,
        kind,
        tone: palette.fill,
        stroke: palette.stroke,
        phase: Math.random() * Math.PI * 2,
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const distFromSpawn = Math.hypot(
        e.clientX - pointer.lastSpawnX,
        e.clientY - pointer.lastSpawnY
      );

      if (distFromSpawn > 18) {
        pointer.lastSpawnX = e.clientX;
        pointer.lastSpawnY = e.clientY;

        const speedScale = Math.min(Math.hypot(dx, dy) * 0.04, 1.8);
        spawnPetal(
          e.clientX + (Math.random() - 0.5) * 10,
          e.clientY + (Math.random() - 0.5) * 10,
          dx * 0.045 + (Math.random() - 0.5) * (0.6 + speedScale * 0.3),
          dy * 0.045 - 0.35 + (Math.random() - 0.5) * 0.5,
          "petal"
        );

        if (Math.random() > 0.35) {
          spawnPetal(
            e.clientX + (Math.random() - 0.5) * 18,
            e.clientY + (Math.random() - 0.5) * 18,
            dx * 0.025 + (Math.random() - 0.5) * 0.8,
            dy * 0.025 - 0.55,
            "mote"
          );
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      const count = 8;
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2 + Math.random() * 0.35;
        const speed = 1.1 + Math.random() * 1.4;
        spawnPetal(
          e.clientX,
          e.clientY,
          Math.cos(theta) * speed,
          Math.sin(theta) * speed - 0.35,
          i % 3 === 0 ? "mote" : "petal"
        );
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor glow halo
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.14;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.14;

      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          140
        );
        glow.addColorStop(0, "rgba(255, 255, 255, 0.32)");
        glow.addColorStop(0.5, "rgba(209, 242, 230, 0.14)");
        glow.addColorStop(1, "rgba(209, 242, 230, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, 140, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fluid petal & mist simulation
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        const alpha =
          progress < 0.18
            ? progress / 0.18
            : Math.max(0, 1 - (progress - 0.18) / 0.82);

        // Soft fluid drag & organic lateral sway
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.012;
        p.x += p.vx + Math.sin(p.life * 0.08 + p.phase) * 0.32;
        p.y += p.vy;
        p.angle += p.spin;

        ctx.save();
        ctx.globalAlpha = alpha * 0.9;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (p.kind === "petal") {
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 0.72, -s * 0.4, s * 0.65, s * 0.55, 0, s * 0.85);
          ctx.bezierCurveTo(-s * 0.65, s * 0.55, -s * 0.72, -s * 0.4, 0, -s);
          ctx.fillStyle = p.tone;
          ctx.fill();
          ctx.strokeStyle = p.stroke;
          ctx.lineWidth = 0.75;
          ctx.stroke();

          // Delicate petal center rib
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.65);
          ctx.lineTo(0, s * 0.55);
          ctx.strokeStyle = "rgba(130, 178, 156, 0.35)";
          ctx.lineWidth = 0.6;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 252, 240, 0.85)";
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[25]"
    />
  );
}
