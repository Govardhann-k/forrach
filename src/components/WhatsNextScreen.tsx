import { useState } from "react";
import { ArrowRight, Heart, Home } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface WhatsNextScreenProps {
  onHome: () => void;
  onEnd: () => void;
}

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

const AFFECTION_NAMES = [
  "JAANU",
  "PYAAR",
  "MY LOVE",
  "SWEETHEART",
  "PRETTY ASF GIRLFRIEND",
  "RACH",
] as const;

const THANK_YOU_NOTE =
  "Also today i really wanted to talk to someone and u called me when i was in the buss and it felt like a wish that came tru, and then i realised, holy shit, A WISH CAME TRUE!!";

export function WhatsNextScreen({ onHome, onEnd }: WhatsNextScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [nameIndex, setNameIndex] = useState(0);

  const isCompleted = nameIndex === AFFECTION_NAMES.length - 1;
  const currentName = AFFECTION_NAMES[nameIndex];

  const handleAdvanceName = () => {
    if (isCompleted) return;
    setNameIndex((prev) => Math.min(prev + 1, AFFECTION_NAMES.length - 1));
  };

  return (
    <motion.section
      key="whats-next-screen"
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
      {/* Top Navigation Bar: Home Only */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05, ease: EASE_LUXE }}
        className="flex items-center justify-end"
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

      {/* Main Centered Editorial Content */}
      <div className="my-auto flex flex-col items-center justify-center py-10 text-center">
        {/* Eyebrow Heading: "whats next?" */}
        <motion.h1
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE_LUXE }}
          className="font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium italic tracking-tight text-[#2D6351]"
        >
          whats next?
        </motion.h1>

        {/* Hairline Botanical Divider */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: EASE_LUXE }}
          className="mx-auto my-7 h-px w-20 bg-[#0F3D2E]/15"
        />

        {/* Huge "I LOVE YOU" + Interactive Pet-Name Button Right Next to It */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.26, ease: EASE_LUXE }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 sm:gap-x-6"
        >
          <span className="font-serif text-[clamp(2.8rem,7vw,5.25rem)] leading-[1.02] font-bold tracking-tight text-[#0F3D2E]">
            I LOVE YOU
          </span>

          <motion.button
            type="button"
            onClick={handleAdvanceName}
            disabled={isCompleted}
            aria-live="polite"
            aria-label={
              isCompleted
                ? `Final name: ${currentName}`
                : `Current name: ${currentName}. Press to reveal next.`
            }
            whileHover={
              isCompleted || prefersReducedMotion
                ? undefined
                : { scale: 1.04, y: -2 }
            }
            whileTap={
              isCompleted || prefersReducedMotion ? undefined : { scale: 0.96 }
            }
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={`relative inline-flex min-h-[60px] items-center justify-center rounded-2xl px-6 py-3 font-serif text-[clamp(1.75rem,4.5vw,3.35rem)] leading-none font-semibold italic tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E] sm:px-8 sm:py-4 ${
              isCompleted
                ? "cursor-default border border-[#175743]/25 bg-[#0F3D2E] text-[#F2FBF7] shadow-[0_20px_44px_-14px_rgba(15,61,46,0.45)]"
                : "glass-surface-elevated cursor-pointer border border-[#0F3D2E]/18 text-[#175743] shadow-[0_18px_40px_-16px_rgba(15,61,46,0.22)] hover:border-[#0F3D2E]/35 hover:bg-white/90"
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentName}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 10, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -10, filter: "blur(4px)" }
                }
                transition={{ duration: 0.25, ease: EASE_LUXE }}
                className="inline-block"
              >
                {currentName}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </motion.div>

        {/* Subtle Progress Hint Until Finished */}
        <AnimatePresence>
          {!isCompleted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="mt-5 text-xs font-medium tracking-wide text-[#4D7F6D]"
            >
              Tap the name ({nameIndex + 1} / {AFFECTION_NAMES.length})
            </motion.p>
          )}
        </AnimatePresence>

        {/* Thank You Note + End Button Revealed Once All Steps Are Pressed ("RACH") */}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              key="thank-you-note"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 26, scale: 0.95, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE_LUXE }}
              className="mt-10 flex w-full max-w-2xl flex-col items-center gap-8"
            >
              <div className="glass-surface-elevated relative w-full overflow-hidden rounded-[2rem] px-7 py-8 text-center sm:px-11 sm:py-10">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#3B6E5C]">
                  <Heart
                    aria-hidden="true"
                    className="h-3.5 w-3.5 fill-[#2D6351]/20 text-[#2D6351]"
                  />
                  <span>Thank You</span>
                </div>

                <p className="font-serif text-[clamp(1.25rem,2.4vw,1.65rem)] leading-[1.6] font-medium text-[#0F3D2E] [text-wrap:pretty]">
                  {THANK_YOU_NOTE}
                </p>
              </div>

              <motion.button
                type="button"
                onClick={onEnd}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE_LUXE }}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#0F3D2E] px-8 py-3 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 text-[#F2FBF7] shadow-[0_14px_30px_-10px_rgba(15,61,46,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#164F3C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
              >
                <span>End</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
