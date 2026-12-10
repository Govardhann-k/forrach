import { useState } from "react";
import { ArrowLeft, Home, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { US_MOMENTS, type UsMoment } from "../data/usMoments";

interface UsMomentsScreenProps {
  onBack: () => void;
  onHome: () => void;
}

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

function CardBackLilyCrest({ idSuffix }: { idSuffix: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      className="h-20 w-20 opacity-90"
    >
      <defs>
        <radialGradient
          id={`crest-petal-${idSuffix}`}
          cx="40%"
          cy="35%"
          r="70%"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F2FBF7" />
          <stop offset="100%" stopColor="#CEE8DC" />
        </radialGradient>
      </defs>
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="#0F3D2E"
        strokeOpacity="0.12"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <g transform="translate(60, 60)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0 0C-9 -12 -11 -28 0 -38C11 -28 9 -12 0 0Z"
              fill={`url(#crest-petal-${idSuffix})`}
              stroke="#B8DCCB"
              strokeWidth="0.9"
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#9BC3B1" />
        <circle cx="0" cy="0" r="2" fill="#D6B065" />
      </g>
    </svg>
  );
}

interface MomentFlipCardProps {
  item: UsMoment;
  index: number;
  isFlipped: boolean;
  onToggle: () => void;
}

function MomentFlipCard({
  item,
  index,
  isFlipped,
  onToggle,
}: MomentFlipCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 26, scale: 0.94 }
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: isFlipped ? 1.02 : 1,
        rotate: isFlipped ? 0 : item.tiltDeg,
      }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -6,
              scale: 1.03,
              rotate: isFlipped ? 0 : item.tiltDeg * 0.45,
            }
      }
      transition={{
        opacity: { duration: 0.55, delay: 0.1 + index * 0.08, ease: EASE_LUXE },
        y: { type: "spring", stiffness: 150, damping: 18 },
        scale: { type: "spring", stiffness: 180, damping: 18 },
        rotate: { type: "spring", stiffness: 130, damping: 16 },
      }}
      className="h-[265px] w-full [perspective:1200px]"
    >
      <motion.button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? `${item.title}: ${item.moment}. Click to turn card back over.`
            : `Reveal ${item.label}`
        }
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 120, damping: 18 }
        }
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full cursor-pointer rounded-[1.75rem] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
      >
        {/* Face-Down ("Tilted Upside Down") Card Front */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="glass-surface absolute inset-0 flex flex-col items-center justify-between rounded-[1.75rem] p-6 text-center transition-shadow duration-300 hover:shadow-[0_24px_48px_-18px_rgba(15,61,46,0.22)]"
        >
          {/* Inverted/Upside-Down Subtle Corner Index for Tactile Charm */}
          <div className="flex w-full items-center justify-between text-[11px] font-medium tracking-wide text-[#4D7F6D]">
            <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <span>Sealed</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="rotate-180">
              <CardBackLilyCrest idSuffix={item.id} />
            </div>
            <p className="mt-3 font-serif text-lg font-medium italic text-[#175743]">
              {item.label}
            </p>
          </div>

          <span className="text-xs font-medium text-[#3B6E5C]">
            Tap to reveal
          </span>
        </div>

        {/* Revealed Moment Side */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="glass-surface-elevated absolute inset-0 flex flex-col justify-between rounded-[1.75rem] p-7 text-left"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#3B6E5C]">
              <span className="tabular-nums font-semibold text-[#0F3D2E]">
                {String(index + 1).padStart(2, "0")} · US
              </span>
              <RotateCcw
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#4D7F6D]"
              />
            </div>

            <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-[#0F3D2E]">
              {item.title}
            </h2>

            <p className="mt-3 text-[14.5px] leading-relaxed text-[#225442]">
              {item.moment}
            </p>
          </div>

          <span className="text-[11px] font-medium text-[#4D7F6D]">
            Tap to turn back
          </span>
        </div>
      </motion.button>
    </motion.div>
  );
}

export function UsMomentsScreen({ onBack, onHome }: UsMomentsScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});

  const toggleCard = (id: number) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealedCount = Object.values(flippedIds).filter(Boolean).length;

  return (
    <motion.section
      key="us-moments-screen"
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
      className="relative z-20 mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-6 pt-8 pb-20 sm:px-10 sm:pt-12 sm:pb-24"
    >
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

      {/* Page Title: "US" Moments */}
      <header className="mt-9 mb-10 text-center sm:mt-11 sm:mb-12">
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_LUXE }}
          className="mb-3 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#3B6E5C]"
        >
          <span className="tabular-nums">
            {revealedCount} / {US_MOMENTS.length} Revealed
          </span>
          <span aria-hidden="true">·</span>
          <span>Tap a card to flip</span>
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: EASE_LUXE }}
          className="mx-auto max-w-2xl font-serif text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[#0F3D2E] [text-wrap:balance]"
        >
          <span className="italic text-[#175743]">&ldquo;US&rdquo;</span> Moments
        </motion.h1>

        <motion.div
          initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.24, ease: EASE_LUXE }}
          className="mx-auto mt-5 h-px w-20 bg-[#0F3D2E]/15"
        />
      </header>

      {/* 5 Tilted Face-Down Cards (3 top + 2 centered bottom on desktop) */}
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-6">
        {US_MOMENTS.map((item, idx) => {
          const spanClass =
            idx < 3
              ? "lg:col-span-2"
              : idx === 3
                ? "lg:col-span-2 lg:col-start-2"
                : "lg:col-span-2";
          return (
            <div key={item.id} className={spanClass}>
              <MomentFlipCard
                item={item}
                index={idx}
                isFlipped={Boolean(flippedIds[item.id])}
                onToggle={() => toggleCard(item.id)}
              />
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
