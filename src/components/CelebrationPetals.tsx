import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface CelebrationPetalsProps {
  burstKey: number;
}

type LilyKind =
  | "stargazer"
  | "madonna"
  | "tiger"
  | "lavender"
  | "calla"
  | "petal"
  | "spark";

interface LilySpeciesStyle {
  outerFill: string;
  innerFill: string;
  stroke: string;
  throat: string;
  speckle?: string;
  anther: string;
}

const LILY_SPECIES: Record<
  Exclude<LilyKind, "petal" | "spark">,
  LilySpeciesStyle
> = {
  stargazer: {
    outerFill: "rgba(250, 212, 226, 0.95)",
    innerFill: "rgba(244, 152, 186, 0.94)",
    stroke: "rgba(220, 118, 156, 0.72)",
    throat: "rgba(255, 245, 248, 0.9)",
    speckle: "rgba(182, 54, 102, 0.75)",
    anther: "#D89A3C",
  },
  madonna: {
    outerFill: "rgba(255, 255, 255, 0.96)",
    innerFill: "rgba(244, 251, 248, 0.95)",
    stroke: "rgba(184, 222, 206, 0.75)",
    throat: "rgba(218, 242, 228, 0.85)",
    anther: "#D4AC5A",
  },
  tiger: {
    outerFill: "rgba(253, 224, 184, 0.95)",
    innerFill: "rgba(247, 178, 126, 0.93)",
    stroke: "rgba(224, 134, 82, 0.72)",
    throat: "rgba(255, 242, 214, 0.9)",
    speckle: "rgba(166, 68, 32, 0.78)",
    anther: "#9E4624",
  },
  lavender: {
    outerFill: "rgba(236, 228, 252, 0.95)",
    innerFill: "rgba(212, 196, 246, 0.93)",
    stroke: "rgba(168, 146, 216, 0.72)",
    throat: "rgba(252, 248, 255, 0.9)",
    speckle: "rgba(128, 96, 184, 0.65)",
    anther: "#E0B963",
  },
  calla: {
    outerFill: "rgba(253, 236, 242, 0.96)",
    innerFill: "rgba(255, 250, 252, 0.95)",
    stroke: "rgba(222, 176, 194, 0.75)",
    throat: "rgba(248, 214, 226, 0.9)",
    anther: "#E6BC53",
  },
};

const PETAL_PALETTE = [
  { fill: "rgba(248, 176, 204, 0.92)", stroke: "rgba(220, 132, 168, 0.65)" },
  { fill: "rgba(255, 255, 255, 0.94)", stroke: "rgba(182, 222, 204, 0.65)" },
  { fill: "rgba(250, 198, 148, 0.9)", stroke: "rgba(224, 152, 96, 0.62)" },
  { fill: "rgba(222, 208, 248, 0.92)", stroke: "rgba(176, 156, 220, 0.65)" },
  { fill: "rgba(222, 245, 234, 0.9)", stroke: "rgba(154, 204, 182, 0.6)" },
  { fill: "rgba(242, 214, 148, 0.88)", stroke: "rgba(204, 168, 92, 0.6)" },
];

const BLOSSOM_KINDS: Exclude<LilyKind, "petal" | "spark">[] = [
  "stargazer",
  "madonna",
  "tiger",
  "lavender",
  "calla",
];

interface CelebrationParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  life: number;
  maxLife: number;
  kind: LilyKind;
  fill: string;
  stroke: string;
  phase: number;
  gravity: number;
}

function drawSixPetalLily(
  ctx: CanvasRenderingContext2D,
  r: number,
  style: LilySpeciesStyle,
  pointed: boolean
) {
  // 3 outer sepals
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const width = pointed ? r * 0.34 : r * 0.42;
    ctx.bezierCurveTo(-width, -r * 0.35, -width * 0.85, -r * 0.82, 0, -r);
    ctx.bezierCurveTo(width * 0.85, -r * 0.82, width, -r * 0.35, 0, 0);
    ctx.fillStyle = style.outerFill;
    ctx.fill();
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }

  // 3 inner petals
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 3 + Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const width = pointed ? r * 0.3 : r * 0.38;
    ctx.bezierCurveTo(-width, -r * 0.32, -width * 0.8, -r * 0.78, 0, -r * 0.94);
    ctx.bezierCurveTo(width * 0.8, -r * 0.78, width, -r * 0.32, 0, 0);
    ctx.fillStyle = style.innerFill;
    ctx.fill();
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    if (style.speckle) {
      ctx.fillStyle = style.speckle;
      ctx.beginPath();
      ctx.arc(-r * 0.08, -r * 0.32, Math.max(0.7, r * 0.045), 0, Math.PI * 2);
      ctx.arc(r * 0.09, -r * 0.38, Math.max(0.7, r * 0.04), 0, Math.PI * 2);
      ctx.arc(0, -r * 0.46, Math.max(0.65, r * 0.038), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Soft glowing throat & anthers
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = style.throat;
  ctx.fill();

  for (let s = 0; s < 5; s++) {
    const a = (s * Math.PI * 2) / 5 - 0.3;
    const tipX = Math.cos(a) * r * 0.36;
    const tipY = Math.sin(a) * r * 0.36;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(tipX, tipY);
    ctx.strokeStyle = "rgba(128, 166, 146, 0.7)";
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(tipX, tipY, Math.max(1, r * 0.07), 0, Math.PI * 2);
    ctx.fillStyle = style.anther;
    ctx.fill();
  }
}

function drawCallaLily(
  ctx: CanvasRenderingContext2D,
  r: number,
  style: LilySpeciesStyle
) {
  // Sculpted trumpet spathe
  ctx.beginPath();
  ctx.moveTo(0, r * 0.55);
  ctx.bezierCurveTo(-r * 0.72, r * 0.18, -r * 0.68, -r * 0.65, 0, -r * 0.95);
  ctx.bezierCurveTo(r * 0.68, -r * 0.65, r * 0.72, r * 0.18, 0, r * 0.55);
  ctx.fillStyle = style.outerFill;
  ctx.fill();
  ctx.strokeStyle = style.stroke;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Inner curved fold
  ctx.beginPath();
  ctx.moveTo(0, r * 0.45);
  ctx.bezierCurveTo(-r * 0.34, r * 0.08, -r * 0.28, -r * 0.45, 0, -r * 0.62);
  ctx.bezierCurveTo(r * 0.28, -r * 0.45, r * 0.34, r * 0.08, 0, r * 0.45);
  ctx.fillStyle = style.throat;
  ctx.fill();

  // Golden spadix
  ctx.beginPath();
  ctx.moveTo(0, r * 0.28);
  ctx.lineTo(0, -r * 0.38);
  ctx.strokeStyle = style.anther;
  ctx.lineWidth = Math.max(1.8, r * 0.15);
  ctx.lineCap = "round";
  ctx.stroke();
}

export function CelebrationPetals({ burstKey }: CelebrationPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<CelebrationParticle[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const pushParticle = (particle: CelebrationParticle) => {
    particlesRef.current.push(particle);
    if (particlesRef.current.length > 420) {
      particlesRef.current.splice(0, particlesRef.current.length - 420);
    }
  };

  const spawnBurst = (originX: number, originY: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 6.2;
      const roll = Math.random();
      let kind: LilyKind = "petal";
      if (roll < 0.48) {
        kind = BLOSSOM_KINDS[Math.floor(Math.random() * BLOSSOM_KINDS.length)];
      } else if (roll > 0.86) {
        kind = "spark";
      }

      const tone =
        PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)];
      const isBlossom = kind !== "petal" && kind !== "spark";

      pushParticle({
        x: originX + (Math.random() - 0.5) * 44,
        y: originY + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size:
          kind === "spark"
            ? 1.8 + Math.random() * 2.4
            : isBlossom
              ? 11 + Math.random() * 9
              : 6 + Math.random() * 6,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.06,
        life: 0,
        maxLife:
          kind === "spark"
            ? 80 + Math.random() * 45
            : 145 + Math.random() * 75,
        kind,
        fill: tone.fill,
        stroke: tone.stroke,
        phase: Math.random() * Math.PI * 2,
        gravity: isBlossom ? 0.042 : 0.036,
      });
    }
  };

  const spawnDenseShower = (width: number, height: number) => {
    // Radial burst around the button & card center
    spawnBurst(width / 2, height * 0.62, 54);

    // Dense full-width cascading shower of diverse lilies from above
    const rainCount = 86;
    for (let i = 0; i < rainCount; i++) {
      const roll = Math.random();
      let kind: LilyKind = "petal";
      if (roll < 0.56) {
        kind = BLOSSOM_KINDS[Math.floor(Math.random() * BLOSSOM_KINDS.length)];
      } else if (roll > 0.88) {
        kind = "spark";
      }

      const tone =
        PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)];
      const isBlossom = kind !== "petal" && kind !== "spark";

      pushParticle({
        x: Math.random() * width,
        y: -20 - Math.random() * 220,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 1.4 + Math.random() * 2.8,
        size:
          kind === "spark"
            ? 2 + Math.random() * 2.2
            : isBlossom
              ? 12 + Math.random() * 11
              : 6.5 + Math.random() * 6.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.045,
        life: 0,
        maxLife: 210 + Math.random() * 90,
        kind,
        fill: tone.fill,
        stroke: tone.stroke,
        phase: Math.random() * Math.PI * 2,
        gravity: 0.022 + Math.random() * 0.015,
      });
    }
  };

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

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("button")) return;
      spawnBurst(e.clientX, e.clientY, 18);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const list = particlesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life += 1;
        if (p.life >= p.maxLife || p.y > height + 50) {
          list.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        const alpha =
          progress < 0.08
            ? progress / 0.08
            : Math.max(0, 1 - (progress - 0.12) / 0.88);

        p.vx *= 0.986;
        p.vy = p.vy * 0.988 + p.gravity;
        p.x += p.vx + Math.sin(p.life * 0.06 + p.phase) * 0.55;
        p.y += p.vy;
        p.angle += p.spin;

        ctx.save();
        ctx.globalAlpha = alpha * 0.94;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (p.kind === "petal") {
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 0.72, -s * 0.4, s * 0.65, s * 0.55, 0, s * 0.85);
          ctx.bezierCurveTo(-s * 0.65, s * 0.55, -s * 0.72, -s * 0.4, 0, -s);
          ctx.fillStyle = p.fill;
          ctx.fill();
          ctx.strokeStyle = p.stroke;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        } else if (p.kind === "spark") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.fill;
          ctx.fill();
        } else if (p.kind === "calla") {
          drawCallaLily(ctx, p.size, LILY_SPECIES.calla);
        } else {
          drawSixPetalLily(
            ctx,
            p.size,
            LILY_SPECIES[p.kind],
            p.kind === "tiger" || p.kind === "stargazer"
          );
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (burstKey === 1) {
      spawnBurst(window.innerWidth / 2, window.innerHeight * 0.36, 56);
    } else {
      spawnDenseShower(window.innerWidth, window.innerHeight);
    }
  }, [burstKey, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[25]"
    />
  );
}
