import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Home, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BONUS_MOMENT_TEXT,
  US_MOMENTS,
  type UsMoment,
} from "../data/usMoments";

interface UsMomentsScreenProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

function CardBackLilyCrest({ idSuffix }: { idSuffix: number | string }) {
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

interface MomentDeckCardProps {
  item: UsMoment;
  index: number;
  isOpened: boolean;
  onOpen: () => void;
}

function MomentDeckCard({
  item,
  index,
  isOpened,
  onOpen,
}: MomentDeckCardProps) {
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
        scale: 1,
        rotate: item.tiltDeg,
      }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -7,
              scale: 1.03,
              rotate: item.tiltDeg * 0.35,
            }
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{
        opacity: { duration: 0.55, delay: 0.08 + index * 0.07, ease: EASE_LUXE },
        y: { type: "spring", stiffness: 150, damping: 18 },
        scale: { type: "spring", stiffness: 180, damping: 18 },
        rotate: { type: "spring", stiffness: 130, damping: 16 },
      }}
      className="h-[250px] w-full"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${item.label}: ${item.title}`}
        className={`relative flex h-full w-full cursor-pointer flex-col items-center justify-between rounded-[1.75rem] p-6 text-center transition-shadow duration-300 hover:shadow-[0_24px_48px_-18px_rgba(15,61,46,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E] ${
          isOpened ? "glass-surface-elevated" : "glass-surface"
        }`}
      >
        <div className="flex w-full items-center justify-between text-[11px] font-medium tracking-wide text-[#4D7F6D]">
          <span className="tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          {isOpened ? (
            <span className="inline-flex items-center gap-1 text-[#175743]">
              <Check aria-hidden="true" className="h-3 w-3" />
              <span>Opened</span>
            </span>
          ) : (
            <span>Sealed</span>
          )}
        </div>

        <div className="flex flex-col items-center">
          <div
            className={
              isOpened
                ? "rotate-0 transition-transform duration-500"
                : "rotate-180"
            }
          >
            <CardBackLilyCrest idSuffix={item.id} />
          </div>
          <p className="mt-3 font-serif text-lg font-medium italic text-[#175743]">
            {item.label}
          </p>
        </div>

        <span className="text-xs font-medium text-[#3B6E5C]">
          {isOpened ? "Tap to read again" : "Tap to open"}
        </span>
      </button>
    </motion.div>
  );
}

interface ExpandedMomentCardProps {
  item: UsMoment;
  index: number;
  onClose: () => void;
}

function ExpandedMomentCard({
  item,
  index,
  onClose,
}: ExpandedMomentCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key={`expanded-${item.id}`}
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.94, y: 18, filter: "blur(6px)" }
      }
      animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.95, y: 12, filter: "blur(6px)" }
      }
      transition={{ duration: 0.45, ease: EASE_LUXE }}
      className="mx-auto w-full max-w-2xl"
    >
      <div className="glass-surface-elevated relative overflow-hidden rounded-[2rem] px-7 py-9 text-left sm:px-11 sm:py-11">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between gap-4 text-xs font-medium tracking-wide text-[#3B6E5C]">
          <span className="tabular-nums font-semibold text-[#0F3D2E]">
            {String(index + 1).padStart(2, "0")} · {item.label}
          </span>
          <span className="italic text-[#4D7F6D]">Us, recently</span>
        </div>

        {/* Moment Heading */}
        <h2 className="mt-5 font-serif text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.15] font-semibold tracking-tight text-[#0F3D2E] [text-wrap:balance]">
          {item.title}
        </h2>

        {/* Hairline Divider */}
        <div className="my-5 h-px w-16 bg-[#0F3D2E]/15" />

        {/* Full Moment Story */}
        <p className="text-[15.5px] leading-[1.78] text-[#1D4E3D] sm:text-[17px]">
          {item.moment}
        </p>

        {/* Dedicated Go Back Button */}
        <div className="mt-8 flex items-center justify-between border-t border-[#0F3D2E]/10 pt-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#0F3D2E] px-6 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 text-[#F2FBF7] shadow-[0_12px_26px_-10px_rgba(15,61,46,0.45)] transition-all duration-200 hover:-translate-x-0.5 hover:bg-[#164F3C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Go Back</span>
          </button>

          <span className="font-serif text-sm italic text-[#4D7F6D]">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(US_MOMENTS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

interface ExpandedBonusCardProps {
  onClose: () => void;
  onNext: () => void;
}

function ExpandedBonusCard({ onClose, onNext }: ExpandedBonusCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key="expanded-bonus"
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.94, y: 18, filter: "blur(6px)" }
      }
      animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.95, y: 12, filter: "blur(6px)" }
      }
      transition={{ duration: 0.45, ease: EASE_LUXE }}
      className="mx-auto w-full max-w-2xl"
    >
      <div className="glass-surface-elevated relative overflow-hidden rounded-[2rem] border border-[#175743]/20 px-7 py-10 text-center sm:px-11 sm:py-12">
        <div className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#3B6E5C]">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[#C79C4A]" />
          <span>Bonus Card</span>
        </div>

        <p className="font-serif text-[clamp(1.5rem,3vw,2.1rem)] leading-snug font-medium italic text-[#0F3D2E] [text-wrap:balance]">
          {BONUS_MOMENT_TEXT}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#0F3D2E]/10 pt-6">
          <button
            type="button"
            onClick={onClose}
            className="glass-surface inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 text-[#0F3D2E] transition-all duration-200 hover:-translate-x-0.5 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Go Back</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#0F3D2E] px-7 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 text-[#F2FBF7] shadow-[0_12px_26px_-10px_rgba(15,61,46,0.45)] transition-all duration-200 hover:translate-x-0.5 hover:bg-[#164F3C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
          >
            <span>Next</span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function UsMomentsScreen({
  onBack,
  onHome,
  onNext,
}: UsMomentsScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openedIds, setOpenedIds] = useState<Record<number, boolean>>({});
  const [activeId, setActiveId] = useState<number | "bonus" | null>(null);
  const [bonusSeen, setBonusSeen] = useState(false);

  const handleOpenCard = (id: number) => {
    setOpenedIds((prev) => ({ ...prev, [id]: true }));
    setActiveId(id);
  };

  const handleOpenBonus = () => {
    setBonusSeen(true);
    setActiveId("bonus");
  };

  const handleCloseExpanded = () => {
    setActiveId(null);
  };

  useEffect(() => {
    if (activeId === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId]);

  const openedCount = US_MOMENTS.filter((m) => openedIds[m.id]).length;
  const allFiveOpened = openedCount === US_MOMENTS.length;
  const activeIndex =
    typeof activeId === "number"
      ? US_MOMENTS.findIndex((item) => item.id === activeId)
      : -1;
  const activeMoment = activeIndex >= 0 ? US_MOMENTS[activeIndex] : null;
  const isBonusExpanded = activeId === "bonus";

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
          onClick={activeMoment || isBonusExpanded ? handleCloseExpanded : onBack}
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

      {/* Page Title: "US" Moments (recently) */}
      <header className="mt-8 mb-9 text-center sm:mt-10 sm:mb-11">
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_LUXE }}
          className="mb-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium tracking-wide text-[#3B6E5C]"
        >
          <span className="tabular-nums">
            {openedCount} / {US_MOMENTS.length} Opened
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {activeMoment || isBonusExpanded
              ? "Reading memory"
              : allFiveOpened
                ? bonusSeen
                  ? "Bonus opened"
                  : "Bonus card unlocked below"
                : "Tap a card to open"}
          </span>
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: EASE_LUXE }}
          className="mx-auto max-w-3xl font-serif text-[clamp(2.2rem,5vw,3.65rem)] leading-[1.08] font-semibold tracking-tight text-[#0F3D2E] [text-wrap:balance]"
        >
          <span className="italic text-[#175743]">&ldquo;US&rdquo;</span> Moments{" "}
          <span className="font-normal italic text-[#2D6351] text-[0.72em]">
            (recently)
          </span>
        </motion.h1>

        <motion.div
          initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.24, ease: EASE_LUXE }}
          className="mx-auto mt-5 h-px w-20 bg-[#0F3D2E]/15"
        />
      </header>

      {/* Switch smoothly between Single Expanded Card (Moment or Bonus) and the Deck */}
      <AnimatePresence mode="wait">
        {isBonusExpanded ? (
          <ExpandedBonusCard
            key="expanded-bonus"
            onClose={handleCloseExpanded}
            onNext={onNext}
          />
        ) : activeMoment ? (
          <ExpandedMomentCard
            key={`expanded-${activeMoment.id}`}
            item={activeMoment}
            index={activeIndex}
            onClose={handleCloseExpanded}
          />
        ) : (
          <motion.div
            key="moments-deck"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, filter: "blur(4px)" }
            }
            transition={{ duration: 0.35, ease: EASE_LUXE }}
            className="flex flex-col items-center gap-10"
          >
            {/* 5 Tilted Cards (3 top + 2 centered bottom on desktop) */}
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
                    <MomentDeckCard
                      item={item}
                      index={idx}
                      isOpened={Boolean(openedIds[item.id])}
                      onOpen={() => handleOpenCard(item.id)}
                    />
                  </div>
                );
              })}
            </div>

            {/* Press-to-Open Bonus Card Once All 5 Moments Have Been Opened */}
            <AnimatePresence>
              {allFiveOpened && (
                <motion.div
                  key="bonus-moment-card"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 24, scale: 0.94, filter: "blur(6px)" }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: EASE_LUXE }}
                  className="mx-auto flex w-full max-w-sm flex-col items-center gap-6"
                >
                  <motion.button
                    type="button"
                    onClick={handleOpenBonus}
                    whileHover={
                      prefersReducedMotion ? undefined : { y: -6, scale: 1.025 }
                    }
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    aria-label="Open Bonus Card"
                    className={`relative flex h-[230px] w-full cursor-pointer flex-col items-center justify-between rounded-[1.75rem] border border-[#175743]/20 p-6 text-center transition-shadow duration-300 hover:shadow-[0_24px_48px_-18px_rgba(15,61,46,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E] ${
                      bonusSeen ? "glass-surface-elevated" : "glass-surface"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between text-[11px] font-medium tracking-wide text-[#4D7F6D]">
                      <span className="inline-flex items-center gap-1 uppercase tracking-[0.16em]">
                        <Sparkles
                          aria-hidden="true"
                          className="h-3 w-3 text-[#C79C4A]"
                        />
                        <span>Bonus</span>
                      </span>
                      {bonusSeen ? (
                        <span className="inline-flex items-center gap-1 text-[#175743]">
                          <Check aria-hidden="true" className="h-3 w-3" />
                          <span>Opened</span>
                        </span>
                      ) : (
                        <span>Sealed</span>
                      )}
                    </div>

                    <div className="flex flex-col items-center">
                      <div
                        className={
                          bonusSeen
                            ? "rotate-0 transition-transform duration-500"
                            : "rotate-180"
                        }
                      >
                        <CardBackLilyCrest idSuffix="bonus" />
                      </div>
                      <p className="mt-3 font-serif text-lg font-medium italic text-[#175743]">
                        Bonus Card
                      </p>
                    </div>

                    <span className="text-xs font-medium text-[#3B6E5C]">
                      {bonusSeen ? "Tap to read again" : "Tap to open"}
                    </span>
                  </motion.button>

                  {bonusSeen && (
                    <motion.button
                      type="button"
                      onClick={onNext}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EASE_LUXE }}
                      className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#0F3D2E] px-8 py-3 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 text-[#F2FBF7] shadow-[0_14px_30px_-10px_rgba(15,61,46,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#164F3C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
                    >
                      <span>Next</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </motion.button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
