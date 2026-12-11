import { Home } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

interface EndScreenProps {
  onHome: () => void;
}

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

export function EndScreen({ onHome }: EndScreenProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      key="end-screen"
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.97, filter: "blur(10px)" }
      }
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.97, filter: "blur(8px)" }
      }
      transition={{ duration: 0.75, ease: EASE_LUXE }}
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

      {/* Main Closing Title Card */}
      <div className="my-auto flex flex-col items-center justify-center py-12 text-center">
        <motion.h1
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 20, letterSpacing: "0.02em" }
          }
          animate={{ opacity: 1, y: 0, letterSpacing: "0.06em" }}
          transition={{ duration: 0.95, delay: 0.15, ease: EASE_LUXE }}
          className="max-w-3xl font-serif text-[clamp(2.25rem,5.8vw,4.4rem)] leading-[1.12] font-bold tracking-[0.06em] text-[#0F3D2E] [text-wrap:balance]"
        >
          THANK YOU FOR UR TIME HERE
        </motion.h1>

        {/* Botanical Hairline Divider */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE_LUXE }}
          className="mx-auto my-8 h-px w-24 bg-[#0F3D2E]/20"
        />

        {/* Post-Credits Avengers-Style Tagline */}
        <motion.p
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, filter: "blur(4px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.95, ease: EASE_LUXE }}
          className="font-serif text-base font-medium italic tracking-[0.18em] text-[#175743] sm:text-lg"
        >
          the website will return.
        </motion.p>
      </div>
    </motion.section>
  );
}
