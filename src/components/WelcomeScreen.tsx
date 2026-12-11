import { useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import {
  AnimatePresence,
  motion,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { FluidCursorGarden } from "./FluidCursorGarden";
import { MagneticButton } from "./MagneticButton";

interface WelcomeScreenProps {
  onContinue: () => void;
  devUnlocked?: boolean;
}

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;
// Unlocks at 11:11 PM on December 11, 2026 (local time)
const UNLOCK_AT_MS = new Date(2026, 11, 11, 23, 11, 0).getTime();

function getGreetingPrefix(hour: number): string {
  if (hour >= 5 && hour < 12) return "Good Morning,";
  if (hour >= 12 && hour < 17) return "Good Afternoon,";
  if (hour >= 17 && hour < 21) return "Good Evening,";
  return "Good Night,";
}

function getAtmosphericNote(hour: number): string {
  if (hour >= 5 && hour < 12) return "or like you prefer, MORNING!";
  if (hour >= 12 && hour < 17) return "GOOD ACTUAL MORNING";
  if (hour >= 17 && hour < 21) return "Golden hour calm, held in mint and lily";
  return "😴😴";
}

interface CornerBloomProps {
  idPrefix: string;
  positionClass: string;
  mirrorClass?: string;
  baseRotate: number;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  cursorActive: MotionValue<number>;
  prefersReducedMotion: boolean | null;
}

function CornerBloom({
  idPrefix,
  positionClass,
  mirrorClass = "",
  baseRotate,
  cursorX,
  cursorY,
  cursorActive,
  prefersReducedMotion,
}: CornerBloomProps) {
  const bloomRef = useRef<HTMLDivElement>(null);

  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const tilt = useMotionValue(baseRotate);
  const scale = useMotionValue(1);

  const springX = useSpring(offsetX, { stiffness: 95, damping: 15 });
  const springY = useSpring(offsetY, { stiffness: 95, damping: 15 });
  const springTilt = useSpring(tilt, { stiffness: 95, damping: 14 });
  const springScale = useSpring(scale, { stiffness: 130, damping: 16 });

  const updateBloom = () => {
    if (prefersReducedMotion || !bloomRef.current) return;
    if (cursorActive.get() === 0) {
      offsetX.set(0);
      offsetY.set(0);
      tilt.set(baseRotate);
      scale.set(1);
      return;
    }

    const rect = bloomRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = cursorX.get() - cx;
    const dy = cursorY.get() - cy;
    const dist = Math.hypot(dx, dy);
    const radius = 270;

    if (dist < radius && dist > 1) {
      const strength = Math.pow(1 - dist / radius, 1.35);
      offsetX.set((-dx / dist) * strength * 20);
      offsetY.set((-dy / dist) * strength * 20);
      tilt.set(baseRotate + (dx / radius) * strength * 18);
      scale.set(1 + strength * 0.18);
    } else {
      offsetX.set((dx / window.innerWidth) * 6);
      offsetY.set((dy / window.innerHeight) * 6);
      tilt.set(baseRotate + (dx / window.innerWidth) * 4);
      scale.set(1);
    }
  };

  useMotionValueEvent(cursorX, "change", updateBloom);
  useMotionValueEvent(cursorY, "change", updateBloom);
  useMotionValueEvent(cursorActive, "change", updateBloom);

  return (
    <motion.div
      ref={bloomRef}
      aria-hidden="true"
      style={
        prefersReducedMotion
          ? undefined
          : {
              x: springX,
              y: springY,
              rotate: springTilt,
              scale: springScale,
            }
      }
      className={`pointer-events-none absolute z-30 h-24 w-24 select-none sm:h-32 sm:w-32 ${positionClass}`}
    >
      <div className={`h-full w-full ${mirrorClass}`}>
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_10px_22px_rgba(15,61,46,0.12)]"
        >
          <defs>
            <radialGradient
              id={`${idPrefix}-bloom-petal`}
              cx="35%"
              cy="35%"
              r="75%"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#F4FBF8" />
              <stop offset="100%" stopColor="#D4EDE1" />
            </radialGradient>
            <radialGradient
              id={`${idPrefix}-bloom-blush`}
              cx="35%"
              cy="35%"
              r="75%"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#F8EDF1" />
              <stop offset="100%" stopColor="#DCEFE5" />
            </radialGradient>
            <linearGradient
              id={`${idPrefix}-bloom-leaf`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#94BDA9" />
              <stop offset="100%" stopColor="#588573" />
            </linearGradient>
          </defs>

          {/* Sculpted Sage Leaves */}
          <path
            d="M16 14C44 26 68 50 78 84C48 72 24 48 16 14Z"
            fill={`url(#${idPrefix}-bloom-leaf)`}
            opacity="0.92"
          />
          <path
            d="M8 62C36 56 64 64 84 84C56 92 28 84 8 62Z"
            fill={`url(#${idPrefix}-bloom-leaf)`}
            opacity="0.85"
          />
          <path
            d="M62 8C70 36 82 60 100 76C100 48 86 24 62 8Z"
            fill={`url(#${idPrefix}-bloom-leaf)`}
            opacity="0.82"
          />

          {/* Delicate Lily Blossom */}
          <g transform="translate(86, 86)">
            {[15, 135, 255].map((angle) => (
              <g key={`co-out-${angle}`} transform={`rotate(${angle})`}>
                <path
                  d="M0 0C-15 -18 -18 -44 0 -62C18 -44 15 -18 0 0Z"
                  fill={`url(#${idPrefix}-bloom-blush)`}
                  stroke="#C9E4D7"
                  strokeWidth="0.9"
                />
              </g>
            ))}
            {[75, 195, 315].map((angle) => (
              <g key={`co-in-${angle}`} transform={`rotate(${angle})`}>
                <path
                  d="M0 0C-16 -16 -20 -40 0 -58C20 -40 16 -16 0 0Z"
                  fill={`url(#${idPrefix}-bloom-petal)`}
                  stroke="#D7EDE2"
                  strokeWidth="0.9"
                />
                <path
                  d="M0 -6C0 -22 0 -38 0 -52"
                  stroke="#BDDCCF"
                  strokeWidth="0.9"
                />
              </g>
            ))}

            {/* Golden Stamens */}
            {[-36, -8, 22, 54, 170].map((a, idx) => (
              <g key={`co-st-${idx}`} transform={`rotate(${a})`}>
                <path
                  d="M0 0Q4 -14 2 -26"
                  stroke="#8EB6A4"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="2"
                  cy="-27"
                  rx="2.6"
                  ry="1.4"
                  transform="rotate(-15 2 -27)"
                  fill="#D6B065"
                />
              </g>
            ))}
            <circle cx="0" cy="0" r="4" fill="#9BC3B1" />
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

interface FloatingPetalsProps {
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  cursorActive: MotionValue<number>;
  prefersReducedMotion: boolean | null;
}

const ORBIT_PETALS = [
  { id: "p1", pos: "-top-6 left-1/4", baseRotate: -18, factor: 16, size: "h-6 w-6" },
  { id: "p2", pos: "top-1/4 -right-6", baseRotate: 42, factor: -18, size: "h-5 w-5" },
  { id: "p3", pos: "-bottom-6 right-1/4", baseRotate: 145, factor: 14, size: "h-6 w-6" },
  { id: "p4", pos: "bottom-1/4 -left-6", baseRotate: -115, factor: -15, size: "h-5 w-5" },
];

function OrbitPetal({
  pos,
  baseRotate,
  factor,
  size,
  cursorX,
  cursorY,
  cursorActive,
  prefersReducedMotion,
}: (typeof ORBIT_PETALS)[number] & FloatingPetalsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rot = useMotionValue(baseRotate);

  const sx = useSpring(px, { stiffness: 80, damping: 14 });
  const sy = useSpring(py, { stiffness: 80, damping: 14 });
  const srot = useSpring(rot, { stiffness: 80, damping: 14 });

  const updatePetal = () => {
    if (prefersReducedMotion || !ref.current) return;
    if (cursorActive.get() === 0) {
      px.set(0);
      py.set(0);
      rot.set(baseRotate);
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = cursorX.get() - cx;
    const dy = cursorY.get() - cy;
    const dist = Math.hypot(dx, dy);

    if (dist < 230 && dist > 1) {
      const pull = (1 - dist / 230) * factor;
      px.set((-dx / dist) * Math.abs(pull) * 1.5);
      py.set((-dy / dist) * Math.abs(pull) * 1.5);
      rot.set(baseRotate + pull * 2.4);
    } else {
      px.set((dx / window.innerWidth) * factor * 0.5);
      py.set((dy / window.innerHeight) * factor * 0.5);
      rot.set(baseRotate + (dx / window.innerWidth) * 12);
    }
  };

  useMotionValueEvent(cursorX, "change", updatePetal);
  useMotionValueEvent(cursorY, "change", updatePetal);
  useMotionValueEvent(cursorActive, "change", updatePetal);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={prefersReducedMotion ? undefined : { x: sx, y: sy, rotate: srot }}
      className={`pointer-events-none absolute z-30 hidden sm:block ${pos} ${size}`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="h-full w-full drop-shadow-sm">
        <path
          d="M16 2C23 10 24 21 16 29C8 21 9 10 16 2Z"
          fill="rgba(255, 255, 255, 0.88)"
          stroke="#C7E3D6"
          strokeWidth="1"
        />
        <path
          d="M16 6V24"
          stroke="#A8CDBD"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
      </svg>
    </motion.div>
  );
}

export function WelcomeScreen({
  onContinue,
  devUnlocked = false,
}: WelcomeScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [now, setNow] = useState<Date>(() => new Date());
  const [isShaking, setIsShaking] = useState(false);

  const cardWrapperRef = useRef<HTMLDivElement>(null);

  // Pure MotionValues for zero-rerender 120fps cursor reactivity
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const cursorActive = useMotionValue(0);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const glowPctX = useMotionValue(50);
  const glowPctY = useMotionValue(50);
  const glowOpacity = useMotionValue(0);

  const springNormX = useSpring(normX, { stiffness: 120, damping: 20 });
  const springNormY = useSpring(normY, { stiffness: 120, damping: 20 });
  const springGlowX = useSpring(glowPctX, { stiffness: 140, damping: 22 });
  const springGlowY = useSpring(glowPctY, { stiffness: 140, damping: 22 });
  const springGlowOpacity = useSpring(glowOpacity, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(springNormX, [-0.5, 0.5], [-3.2, 3.2]);
  const rotateX = useTransform(springNormY, [-0.5, 0.5], [3.2, -3.2]);

  const specularBackground = useMotionTemplate`radial-gradient(460px circle at ${springGlowX}% ${springGlowY}%, rgba(255, 255, 255, 0.62), rgba(209, 242, 230, 0.16) 45%, transparent 72%)`;
  const rimBackground = useMotionTemplate`radial-gradient(320px circle at ${springGlowX}% ${springGlowY}%, rgba(255, 255, 255, 0.9), rgba(124, 166, 149, 0.25) 45%, transparent 75%)`;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      cursorActive.set(1);

      if (!cardWrapperRef.current) return;
      const rect = cardWrapperRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      const clampedX = Math.max(-0.5, Math.min(0.5, relX - 0.5));
      const clampedY = Math.max(-0.5, Math.min(0.5, relY - 0.5));
      normX.set(clampedX);
      normY.set(clampedY);

      glowPctX.set(Math.max(-20, Math.min(120, relX * 100)));
      glowPctY.set(Math.max(-20, Math.min(120, relY * 100)));

      const nearCard =
        relX > -0.25 && relX < 1.25 && relY > -0.25 && relY < 1.25;
      glowOpacity.set(nearCard ? 1 : 0.35);
    };

    const handlePointerLeave = () => {
      cursorActive.set(0);
      normX.set(0);
      normY.set(0);
      glowOpacity.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [
    cursorActive,
    cursorX,
    cursorY,
    glowOpacity,
    glowPctX,
    glowPctY,
    normX,
    normY,
    prefersReducedMotion,
  ]);

  const isUnlocked = devUnlocked || now.getTime() >= UNLOCK_AT_MS;
  const remainingMs = Math.max(0, UNLOCK_AT_MS - now.getTime());
  const totalMinutesRemaining =
    remainingMs > 0 ? Math.ceil(remainingMs / 60_000) : 0;
  const hoursRemaining = Math.floor(totalMinutesRemaining / 60);
  const minutesRemaining = totalMinutesRemaining % 60;
  const hour = now.getHours();
  const greetingPrefix = getGreetingPrefix(hour);
  const atmosphericNote = getAtmosphericNote(hour);

  const formattedTime = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
  const formattedDate = now.toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <motion.section
      key="welcome-screen"
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.96, filter: "blur(8px)" }
      }
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.04, filter: "blur(10px)" }
      }
      transition={{ duration: 0.65, ease: EASE_LUXE }}
      className="relative z-20 flex min-h-dvh w-full items-center justify-center px-6 py-16 sm:px-10"
    >
      {/* Fluid Cursor Petal & Dew Canvas Layer */}
      <FluidCursorGarden />

      {/* Perspective Container Around the Welcome Box */}
      <div
        ref={cardWrapperRef}
        className="relative w-full max-w-2xl [perspective:1200px]"
      >
        {/* Interactive Botanical Corner Lilies Framing the Box */}
        <CornerBloom
          idPrefix="card-tl"
          positionClass="-top-9 -left-7 sm:-top-12 sm:-left-11"
          baseRotate={-8}
          cursorX={cursorX}
          cursorY={cursorY}
          cursorActive={cursorActive}
          prefersReducedMotion={prefersReducedMotion}
        />
        <CornerBloom
          idPrefix="card-tr"
          positionClass="-top-9 -right-7 sm:-top-12 sm:-right-11"
          mirrorClass="-scale-x-100"
          baseRotate={8}
          cursorX={cursorX}
          cursorY={cursorY}
          cursorActive={cursorActive}
          prefersReducedMotion={prefersReducedMotion}
        />
        <CornerBloom
          idPrefix="card-bl"
          positionClass="-bottom-9 -left-7 sm:-bottom-12 sm:-left-11"
          mirrorClass="-scale-y-100"
          baseRotate={6}
          cursorX={cursorX}
          cursorY={cursorY}
          cursorActive={cursorActive}
          prefersReducedMotion={prefersReducedMotion}
        />
        <CornerBloom
          idPrefix="card-br"
          positionClass="-bottom-9 -right-7 sm:-bottom-12 sm:-right-11"
          mirrorClass="-scale-x-100 -scale-y-100"
          baseRotate={-6}
          cursorX={cursorX}
          cursorY={cursorY}
          cursorActive={cursorActive}
          prefersReducedMotion={prefersReducedMotion}
        />

        {/* Floating Orbiting Petals Around the Edges */}
        {ORBIT_PETALS.map((petal) => (
          <OrbitPetal
            key={petal.id}
            {...petal}
            cursorX={cursorX}
            cursorY={cursorY}
            cursorActive={cursorActive}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}

        {/* Frosted-Glass Sanctuary Box with 3D Cursor Tilt & Specular Rim */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          className="glass-surface relative overflow-hidden rounded-[2rem] px-7 py-12 text-center sm:px-14 sm:py-16"
        >
          {/* Dynamic Liquid Specular Rim Highlight */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{
                background: rimBackground,
                opacity: springGlowOpacity,
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
              className="pointer-events-none absolute inset-0 rounded-[2rem] p-[1.5px]"
            />
          )}

          {/* Dynamic Liquid Glass Surface Bloom */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{
                background: specularBackground,
                opacity: springGlowOpacity,
              }}
              className="pointer-events-none absolute inset-0 rounded-[2rem]"
            />
          )}

          <div className="relative z-10">
            {/* Quiet editorial metadata line */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_LUXE }}
              className="mb-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#3B6E5C] sm:text-[13px]"
            >
              <span>{formattedDate}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={now.toISOString()} className="tabular-nums">
                {formattedTime}
              </time>
              <span aria-hidden="true">·</span>
              <span>For RACH</span>
            </motion.div>

            {/* Main Time-Based Editorial Greeting */}
            <motion.h1
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: EASE_LUXE }}
              className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.06] font-medium tracking-tight text-[#0F3D2E] [text-wrap:balance]"
            >
              <span className="block">{greetingPrefix}</span>
              <span className="relative mt-1 inline-block font-semibold italic text-[#175743]">
                RACH
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 18"
                  fill="none"
                  className="mx-auto mt-1 h-3 w-full max-w-[170px]"
                >
                  <motion.path
                    d="M6 12C52 3 128 3 174 11"
                    stroke="#649783"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={
                      prefersReducedMotion
                        ? undefined
                        : { pathLength: 0, opacity: 0 }
                    }
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 1.1, delay: 0.42, ease: EASE_LUXE }}
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Atmospheric Subtitle */}
            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: EASE_LUXE }}
              className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[#2D6351] sm:text-base"
            >
              {atmosphericNote}
            </motion.p>

            {/* Hairline Botanical Divider */}
            <motion.div
              initial={
                prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }
              }
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.36, ease: EASE_LUXE }}
              className="mx-auto my-8 h-px w-24 bg-[#0F3D2E]/15"
            />

            {/* Primary Magnetic CTA (Locked until 11:11 PM Dec 11, 2026 unless dev-unlocked) */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: EASE_LUXE }}
              className="flex flex-col items-center justify-center gap-3.5"
            >
              <AnimatePresence mode="wait">
                {isUnlocked ? (
                  <motion.div
                    key="unlocked-cta"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.94 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: EASE_LUXE }}
                  >
                    <MagneticButton label="Let's Jump In" onClick={onContinue} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="locked-cta"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: EASE_LUXE }}
                    className="flex flex-col items-center gap-3.5"
                  >
                    <motion.button
                      type="button"
                      aria-disabled="true"
                      onClick={() => setIsShaking(true)}
                      animate={
                        isShaking && !prefersReducedMotion
                          ? { x: [0, -6, 6, -4, 4, 0] }
                          : { x: 0 }
                      }
                      onAnimationComplete={() => setIsShaking(false)}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="inline-flex min-h-[48px] cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-[#0F3D2E]/18 bg-[#0F3D2E]/10 px-8 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 text-[#0F3D2E]/65 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
                    >
                      <Lock aria-hidden="true" className="h-4 w-4" />
                      <span>Let&apos;s Jump In</span>
                    </motion.button>

                    <p className="font-serif text-base italic text-[#2D6351] sm:text-lg">
                      You&apos;re gonna have to wait a lil bit more sweetheartt, but i do have something for ya 😉
                    </p>

                    {totalMinutesRemaining > 0 && (
                      <div
                        aria-live="off"
                        className="mt-1 flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 border-t border-[#0F3D2E]/10 pt-3.5 text-[#3B6E5C]"
                      >
                        <span className="inline-flex items-baseline gap-1.5">
                          <span className="font-serif text-xl font-medium tabular-nums text-[#175743] sm:text-[22px]">
                            {hoursRemaining}
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B6E5C]/85">
                            {hoursRemaining === 1 ? "hour" : "hours"}
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-[#3B6E5C]/45">
                          ·
                        </span>
                        <span className="inline-flex items-baseline gap-1.5">
                          <span className="font-serif text-xl font-medium tabular-nums text-[#175743] sm:text-[22px]">
                            {minutesRemaining}
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B6E5C]/85">
                            {minutesRemaining === 1 ? "minute" : "minutes"}
                          </span>
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B6E5C]/70">
                          to go
                        </span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
