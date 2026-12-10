import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Flower2, Home } from "lucide-react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface CountdownScreenProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

function getDaysUntilJan7(now: Date): { days: number; targetYear: number } {
  const todayMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  let targetYear = now.getFullYear();
  let targetMidnight = new Date(targetYear, 0, 7);

  if (todayMidnight.getTime() > targetMidnight.getTime()) {
    targetYear += 1;
    targetMidnight = new Date(targetYear, 0, 7);
  }

  const diffDays = Math.round(
    (targetMidnight.getTime() - todayMidnight.getTime()) / 86400000
  );

  return { days: Math.max(0, diffDays), targetYear };
}

interface FloatingCatchButtonProps {
  onCatch: () => void;
}

function FloatingCatchButton({ onCatch }: FloatingCatchButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const phaseRef = useRef<"waiting" | "hard" | "easy">("waiting");
  const lastDodgeAtRef = useRef(0);
  const relaxTimerRef = useRef<number | null>(null);
  const hardIntervalRef = useRef<number | null>(null);

  const posX = useMotionValue(0);
  const posY = useMotionValue(0);

  const moveToPosition = useCallback(
    (avoidX?: number, avoidY?: number, fast = false) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const bw = buttonRef.current?.offsetWidth ?? 230;
      const bh = buttonRef.current?.offsetHeight ?? 48;

      const minX = 24;
      const maxX = Math.max(minX + 10, vw - bw - 24);
      const minY = 82;
      const maxY = Math.max(minY + 10, vh - bh - 28);

      const candidates = [
        { x: minX + Math.random() * ((maxX - minX) * 0.35), y: minY + Math.random() * 65 },
        { x: maxX - Math.random() * ((maxX - minX) * 0.35), y: minY + Math.random() * 65 },
        { x: minX + Math.random() * ((maxX - minX) * 0.35), y: maxY - Math.random() * 75 },
        { x: maxX - Math.random() * ((maxX - minX) * 0.35), y: maxY - Math.random() * 75 },
        { x: minX + Math.random() * (maxX - minX) * 0.2, y: (minY + maxY) / 2 + (Math.random() - 0.5) * 90 },
        { x: maxX - Math.random() * (maxX - minX) * 0.2, y: (minY + maxY) / 2 + (Math.random() - 0.5) * 90 },
      ];

      let chosen = candidates[Math.floor(Math.random() * candidates.length)];
      const refX = avoidX ?? posX.get() + bw / 2;
      const refY = avoidY ?? posY.get() + bh / 2;

      let bestDist = -1;
      for (const c of candidates) {
        const dist = Math.hypot(c.x + bw / 2 - refX, c.y + bh / 2 - refY);
        if (dist > bestDist) {
          bestDist = dist;
          chosen = c;
        }
      }

      const springConfig = fast
        ? { type: "spring" as const, stiffness: 210, damping: 18 }
        : { type: "spring" as const, stiffness: 42, damping: 16 };

      animate(posX, chosen.x, springConfig);
      animate(posY, chosen.y, springConfig);
    },
    [posX, posY]
  );

  const startHardPhase = useCallback(
    (avoidX?: number, avoidY?: number) => {
      if (phaseRef.current !== "waiting") return;
      phaseRef.current = "hard";
      lastDodgeAtRef.current = performance.now();
      moveToPosition(avoidX, avoidY, true);

      hardIntervalRef.current = window.setInterval(() => {
        if (phaseRef.current === "hard") {
          moveToPosition(undefined, undefined, true);
        }
      }, 900);

      relaxTimerRef.current = window.setTimeout(() => {
        phaseRef.current = "easy";
        if (hardIntervalRef.current !== null) {
          window.clearInterval(hardIntervalRef.current);
          hardIntervalRef.current = null;
        }
      }, 5_000);
    },
    [moveToPosition]
  );

  useEffect(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const bw = 230;
    posX.set(Math.max(24, vw / 2 - bw / 2));
    posY.set(Math.max(82, vh - 92));

    if (prefersReducedMotion) return;

    phaseRef.current = "waiting";

    // Calm ambient drift before & after the 5s hard chase
    const gentleInterval = window.setInterval(() => {
      if (phaseRef.current !== "hard") {
        moveToPosition(undefined, undefined, false);
      }
    }, 2600);

    const handlePointerMove = (e: PointerEvent) => {
      if (phaseRef.current === "easy" || !buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

      if (dist < 145) {
        if (phaseRef.current === "waiting") {
          startHardPhase(e.clientX, e.clientY);
          return;
        }

        const now = performance.now();
        if (now - lastDodgeAtRef.current < 160) return;
        lastDodgeAtRef.current = now;
        moveToPosition(e.clientX, e.clientY, true);
      }
    };

    const handleResize = () => moveToPosition(undefined, undefined, false);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.clearInterval(gentleInterval);
      if (hardIntervalRef.current !== null) {
        window.clearInterval(hardIntervalRef.current);
      }
      if (relaxTimerRef.current !== null) {
        window.clearTimeout(relaxTimerRef.current);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [moveToPosition, posX, posY, prefersReducedMotion, startHardPhase]);

  const handleInteractionAttempt = (
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (prefersReducedMotion || phaseRef.current === "easy") return;
    if (phaseRef.current === "waiting") {
      startHardPhase(e.clientX, e.clientY);
    } else {
      moveToPosition(e.clientX, e.clientY, true);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Allow keyboard activation immediately; pointer clicks during active hard phase dodge away
    if (
      !prefersReducedMotion &&
      e.detail > 0 &&
      phaseRef.current !== "easy"
    ) {
      if (phaseRef.current === "waiting") {
        startHardPhase(e.clientX, e.clientY);
      } else {
        moveToPosition(e.clientX, e.clientY, true);
      }
      return;
    }
    onCatch();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.55, ease: EASE_LUXE }}
      style={{
        left: 0,
        top: 0,
        x: posX,
        y: posY,
      }}
      className="fixed z-30"
    >
      <motion.button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        onPointerEnter={handleInteractionAttempt}
        onPointerDown={handleInteractionAttempt}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        className="glass-surface-elevated group inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full border border-[#0F3D2E]/18 px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 text-[#0F3D2E] shadow-[0_16px_38px_-10px_rgba(15,61,46,0.24)] transition-colors duration-200 hover:bg-[#0F3D2E] hover:text-[#F4FBF8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E] sm:text-sm"
      >
        <Flower2 aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span>catch me for next page</span>
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </motion.button>
    </motion.div>
  );
}

export function CountdownScreen({
  onBack,
  onHome,
  onNext,
}: CountdownScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [now, setNow] = useState<Date>(() => new Date());
  const [showCatchButton, setShowCatchButton] = useState(false);
  const cardWrapperRef = useRef<HTMLDivElement>(null);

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

  const rotateY = useTransform(springNormX, [-0.5, 0.5], [-2.8, 2.8]);
  const rotateX = useTransform(springNormY, [-0.5, 0.5], [2.8, -2.8]);

  const specularBackground = useMotionTemplate`radial-gradient(480px circle at ${springGlowX}% ${springGlowY}%, rgba(255, 255, 255, 0.58), rgba(209, 242, 230, 0.16) 45%, transparent 72%)`;
  const rimBackground = useMotionTemplate`radial-gradient(340px circle at ${springGlowX}% ${springGlowY}%, rgba(255, 255, 255, 0.88), rgba(124, 166, 149, 0.25) 45%, transparent 75%)`;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  // Reveal "catch me for next page" 10 seconds after entering the third page
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowCatchButton(true);
    }, 10_000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!cardWrapperRef.current) return;
      const rect = cardWrapperRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      normX.set(Math.max(-0.5, Math.min(0.5, relX - 0.5)));
      normY.set(Math.max(-0.5, Math.min(0.5, relY - 0.5)));

      glowPctX.set(Math.max(-20, Math.min(120, relX * 100)));
      glowPctY.set(Math.max(-20, Math.min(120, relY * 100)));

      const nearCard =
        relX > -0.25 && relX < 1.25 && relY > -0.25 && relY < 1.25;
      glowOpacity.set(nearCard ? 1 : 0.35);
    };

    const handlePointerLeave = () => {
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
  }, [glowOpacity, glowPctX, glowPctY, normX, normY, prefersReducedMotion]);

  const { days, targetYear } = getDaysUntilJan7(now);
  const dayLabel = days === 1 ? "Day" : "Days";

  return (
    <motion.section
      key="countdown-screen"
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.96, filter: "blur(8px)" }
      }
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, filter: "none" }
      }
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.96, filter: "blur(8px)" }
      }
      transition={{ duration: 0.65, ease: EASE_LUXE }}
      className="relative z-20 flex min-h-dvh w-full flex-col"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pt-8 pb-16 sm:px-10 sm:pt-12 sm:pb-20">
        {/* Top Navigation Bar: Back + Home */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE_LUXE }}
          className="flex items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={onBack}
            className="glass-surface inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 text-[#0F3D2E] transition-all duration-200 hover:-translate-x-0.5 hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onHome}
            aria-label="Go to home screen"
            className="glass-surface inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 text-[#0F3D2E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
          >
            <Home aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Home</span>
          </button>
        </motion.div>

        {/* Centered Day-Only Countdown Sanctuary */}
        <div className="flex flex-1 items-center justify-center py-8 sm:py-10">
        <div
          ref={cardWrapperRef}
          className="w-full max-w-xl [perspective:1200px]"
        >
          <motion.article
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            className="glass-surface-elevated relative overflow-hidden rounded-[2rem] px-8 py-14 text-center sm:px-14 sm:py-16"
          >
            {/* Dynamic Liquid Specular Rim */}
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

            {/* Dynamic Liquid Glass Bloom */}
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
              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXE }}
                className="mb-6 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#3B6E5C] sm:text-[13px]"
              >
                <span>Counting Down</span>
                <span aria-hidden="true">·</span>
                <span>January 7, {targetYear}</span>
              </motion.p>

              {/* Day-Only Hero Number */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, scale: 0.9, y: 16 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: EASE_LUXE }}
                className="flex flex-col items-center"
              >
                <span className="font-serif text-[clamp(4.75rem,13vw,8.25rem)] leading-none font-semibold tracking-tight tabular-nums text-[#0F3D2E]">
                  {days}
                </span>
                <span className="mt-3 font-serif text-3xl font-medium italic text-[#175743] sm:text-4xl">
                  {days === 0 ? "It's Today!" : `${dayLabel} to Go`}
                </span>
              </motion.div>

              <svg
                aria-hidden="true"
                viewBox="0 0 180 16"
                fill="none"
                className="mx-auto mt-4 h-2.5 w-40"
              >
                <motion.path
                  d="M6 11C52 2 128 2 174 10"
                  stroke="#649783"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : { pathLength: 0, opacity: 0 }
                  }
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={{ duration: 1, delay: 0.36, ease: EASE_LUXE }}
                />
              </svg>

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.28, ease: EASE_LUXE }}
                className="mx-auto mt-6 max-w-sm text-[15px] leading-relaxed text-[#225442] sm:text-base"
              >
                Until January 7th with my PRETY PRETTYY GIRLFRIENDDD 🎉
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45, ease: EASE_LUXE }}
                className="mx-auto mt-4 max-w-sm font-serif text-lg italic text-[#3B6E5C] sm:text-xl"
              >
                u might think okay yeah soooo what now?
              </motion.p>
            </div>
          </motion.article>
        </div>
      </div>
      </div>

      {/* Delayed Floating "catch me for next page" Button */}
      <AnimatePresence>
        {showCatchButton && <FloatingCatchButton onCatch={onNext} />}
      </AnimatePresence>
    </motion.section>
  );
}
