import { useEffect, useRef, useState } from "react";
import { ArrowRight, Flower2, Home } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ANNIVERSARY_CONFIG } from "../data/anniversary";
import { CelebrationPetals } from "./CelebrationPetals";

interface AnniversaryScreenProps {
  onHome: () => void;
  onNext: () => void;
}

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

interface ElapsedTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getElapsedSince(isoDate: string, now: number): ElapsedTime {
  const start = new Date(isoDate).getTime();
  const diffSeconds = Math.max(0, Math.floor((now - start) / 1000));
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;
  return { days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export function AnniversaryScreen({ onHome, onNext }: AnniversaryScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [burstKey, setBurstKey] = useState<number>(1);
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
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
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

  const elapsed = getElapsedSince(ANNIVERSARY_CONFIG.saidYesDate, nowMs);

  const timeUnits = [
    { label: elapsed.days === 1 ? "Day" : "Days", value: String(elapsed.days) },
    { label: elapsed.hours === 1 ? "Hour" : "Hours", value: padTwo(elapsed.hours) },
    { label: elapsed.minutes === 1 ? "Minute" : "Minutes", value: padTwo(elapsed.minutes) },
    { label: elapsed.seconds === 1 ? "Second" : "Seconds", value: padTwo(elapsed.seconds) },
  ];

  return (
    <motion.section
      key="anniversary-screen"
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
          : { opacity: 0, scale: 0.96, filter: "blur(8px)" }
      }
      transition={{ duration: 0.65, ease: EASE_LUXE }}
      className="relative z-20 mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-6 pt-8 pb-16 sm:px-10 sm:pt-12 sm:pb-20"
    >
      <CelebrationPetals burstKey={burstKey} />

      {/* Top Navigation Bar with Home Button */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05, ease: EASE_LUXE }}
        className="flex items-center justify-start"
      >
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

      {/* Centered One-Month Celebration Sanctuary */}
      <div className="flex flex-1 items-center justify-center py-8 sm:py-10">
        <div
          ref={cardWrapperRef}
          className="w-full max-w-2xl [perspective:1200px]"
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
            className="glass-surface-elevated relative overflow-hidden rounded-[2rem] px-7 py-11 text-center sm:px-14 sm:py-14"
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
              {/* Quiet Editorial Kicker */}
              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXE }}
                className="mb-5 text-xs font-medium tracking-wide text-[#3B6E5C] sm:text-[13px]"
              >
                {ANNIVERSARY_CONFIG.kicker}
              </motion.p>

              {/* Celebration Headline */}
              <motion.h1
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.14, ease: EASE_LUXE }}
                className="mx-auto max-w-xl font-serif text-[clamp(2rem,4.8vw,3.45rem)] leading-[1.12] font-semibold tracking-[0.01em] text-[#0F3D2E] [text-wrap:balance]"
              >
                <span>{ANNIVERSARY_CONFIG.headlineLead} </span>
                <span className="relative inline-block italic text-[#175743]">
                  {ANNIVERSARY_CONFIG.headlineAccent}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 210 16"
                    fill="none"
                    className="mx-auto mt-1 h-2.5 w-full max-w-[190px]"
                  >
                    <motion.path
                      d="M6 11C62 2 148 2 204 10"
                      stroke="#649783"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={
                        prefersReducedMotion
                          ? undefined
                          : { pathLength: 0, opacity: 0 }
                      }
                      animate={{ pathLength: 1, opacity: 0.85 }}
                      transition={{ duration: 1, delay: 0.42, ease: EASE_LUXE }}
                    />
                  </svg>
                </span>
              </motion.h1>

              {/* Live Time Elapsed Counter */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.24, ease: EASE_LUXE }}
                className="mx-auto mt-9 grid max-w-lg grid-cols-4 divide-x divide-[#0F3D2E]/12 border-y border-[#0F3D2E]/10 py-5"
              >
                {timeUnits.map((unit) => (
                  <div key={unit.label} className="px-2">
                    <div className="font-serif text-3xl font-semibold tracking-tight tabular-nums text-[#0F3D2E] sm:text-4xl">
                      {unit.value}
                    </div>
                    <div className="mt-1 text-[11px] font-medium tracking-wide text-[#4D7F6D] sm:text-xs">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Dedicated 1-Month Note */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.32, ease: EASE_LUXE }}
                className="mx-auto mt-8 max-w-lg"
              >
                <h2 className="font-serif text-2xl font-medium italic text-[#175743] sm:text-[1.65rem]">
                  {ANNIVERSARY_CONFIG.noteTitle}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.85] text-[#225442] sm:text-base">
                  <span>{ANNIVERSARY_CONFIG.noteBody}</span>
                  <motion.button
                    type="button"
                    onClick={onNext}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="group ml-2 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#0F3D2E]/20 bg-white/80 px-4 py-1.5 align-baseline text-sm font-semibold whitespace-nowrap shrink-0 text-[#0F3D2E] shadow-sm transition-colors duration-200 hover:border-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-[#F4FBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
                  >
                    <span>is what?</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </motion.button>
                </p>
              </motion.div>

              {/* Interactive Petal Celebration Trigger */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.4, ease: EASE_LUXE }}
                className="mt-9 flex justify-center"
              >
                <motion.button
                  type="button"
                  onClick={() => setBurstKey((prev) => prev + 1)}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full bg-[#0F3D2E] px-7 py-3 text-sm font-medium whitespace-nowrap shrink-0 text-[#F4FBF8] shadow-[0_14px_30px_-10px_rgba(15,61,46,0.36)] transition-shadow duration-300 hover:shadow-[0_18px_38px_-8px_rgba(15,61,46,0.46)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
                >
                  <Flower2 aria-hidden="true" className="h-4 w-4" />
                  <span>press here</span>
                </motion.button>
              </motion.div>
            </div>
          </motion.article>
        </div>
      </div>
    </motion.section>
  );
}
