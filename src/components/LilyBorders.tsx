import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface LilyBordersProps {
  screen: "welcome" | "anniversary" | "countdown" | "moments" | "whats-next" | "end";
}

function WhiteLilyCluster({ idPrefix }: { idPrefix: string }) {
  return (
    <svg
      viewBox="0 0 380 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full drop-shadow-[0_12px_28px_rgba(15,61,46,0.08)]"
    >
      <defs>
        <linearGradient
          id={`${idPrefix}-leaf-deep`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#8DB6A4" />
          <stop offset="55%" stopColor="#65927F" />
          <stop offset="100%" stopColor="#46705F" />
        </linearGradient>
        <linearGradient
          id={`${idPrefix}-leaf-soft`}
          x1="0%"
          y1="100%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#A9CBB9" />
          <stop offset="100%" stopColor="#6F9B88" />
        </linearGradient>
        <radialGradient
          id={`${idPrefix}-petal-white`}
          cx="35%"
          cy="35%"
          r="75%"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F5FBF8" />
          <stop offset="100%" stopColor="#DCEEE5" />
        </radialGradient>
        <radialGradient
          id={`${idPrefix}-petal-blush`}
          cx="30%"
          cy="30%"
          r="80%"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F8EFF2" />
          <stop offset="100%" stopColor="#E1F2EA" />
        </radialGradient>
        <linearGradient
          id={`${idPrefix}-throat`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#B8DEC9" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Background Sage Foliage Leaves */}
      <g opacity="0.92">
        <path
          d="M28 18C68 38 118 82 142 148C94 128 48 84 28 18Z"
          fill={`url(#${idPrefix}-leaf-deep)`}
        />
        <path
          d="M31 23C66 56 101 97 136 143"
          stroke="#DCEFE6"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />

        <path
          d="M12 104C58 98 118 114 162 152C112 162 56 144 12 104Z"
          fill={`url(#${idPrefix}-leaf-soft)`}
        />
        <path
          d="M18 106C68 112 114 128 156 149"
          stroke="#EBF8F2"
          strokeWidth="1.1"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />

        <path
          d="M118 10C124 62 154 114 198 148C188 94 158 46 118 10Z"
          fill={`url(#${idPrefix}-leaf-soft)`}
        />
        <path
          d="M122 18C144 64 168 102 194 142"
          stroke="#EBF8F2"
          strokeWidth="1.1"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />

        <path
          d="M42 224C86 196 140 190 194 210C150 242 92 250 42 224Z"
          fill={`url(#${idPrefix}-leaf-deep)`}
        />
        <path
          d="M214 36C216 84 232 130 264 162C264 112 246 68 214 36Z"
          fill={`url(#${idPrefix}-leaf-deep)`}
          opacity="0.78"
        />
      </g>

      {/* Delicate Unopened Lily Bud (Top-Right Branch) */}
      <g transform="translate(226, 36) rotate(28)">
        <path
          d="M24 0C42 24 44 58 24 84C4 58 6 24 24 0Z"
          fill={`url(#${idPrefix}-petal-blush)`}
          stroke="#C7E2D6"
          strokeWidth="1"
        />
        <path
          d="M24 4C32 28 32 54 24 80"
          stroke="#A8CDBD"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <path
          d="M24 82C22 102 18 120 12 138"
          stroke="#5F8D7A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Secondary Soft Blush-Mint Lily Blossom (Lower Left) */}
      <g transform="translate(36, 174) rotate(-14) scale(0.68)">
        <g transform="translate(110, 110)">
          {/* Outer 3 Petals */}
          {[0, 120, 240].map((angle) => (
            <g key={`sec-out-${angle}`} transform={`rotate(${angle})`}>
              <path
                d="M0 0C-26 -30 -32 -78 0 -106C32 -78 26 -30 0 0Z"
                fill={`url(#${idPrefix}-petal-blush)`}
                stroke="#CDE5DA"
                strokeWidth="1"
              />
              <path
                d="M0 -8C0 -42 0 -74 0 -98"
                stroke="#D4E8DF"
                strokeWidth="1.1"
              />
            </g>
          ))}
          {/* Inner 3 Petals */}
          {[60, 180, 300].map((angle) => (
            <g key={`sec-in-${angle}`} transform={`rotate(${angle})`}>
              <path
                d="M0 0C-22 -28 -28 -72 0 -98C28 -72 22 -28 0 0Z"
                fill={`url(#${idPrefix}-petal-white)`}
                stroke="#D8EDE3"
                strokeWidth="1"
              />
              <path
                d="M0 0C-10 -14 -10 -32 0 -46C10 -32 10 -14 0 0Z"
                fill={`url(#${idPrefix}-throat)`}
              />
            </g>
          ))}
          {/* Stamens */}
          {[-35, -12, 12, 35, 165].map((a, idx) => (
            <g key={`sec-st-${idx}`} transform={`rotate(${a})`}>
              <path
                d="M0 0Q6 -22 2 -42"
                stroke="#9AC1AF"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <ellipse
                cx="2"
                cy="-44"
                rx="3.4"
                ry="1.8"
                transform="rotate(-15 2 -44)"
                fill="#D5AF63"
              />
            </g>
          ))}
          <circle cx="0" cy="0" r="5" fill="#9BC3B1" />
        </g>
      </g>

      {/* Primary Hero White Lily Blossom */}
      <g transform="translate(152, 148) rotate(12)">
        {/* Outer 3 Sepals */}
        {[18, 138, 258].map((angle) => (
          <g key={`main-out-${angle}`} transform={`rotate(${angle})`}>
            <path
              d="M0 0C-30 -36 -38 -88 -2 -124C36 -88 30 -36 0 0Z"
              fill={`url(#${idPrefix}-petal-blush)`}
              stroke="#C9E4D8"
              strokeWidth="1.1"
            />
            <path
              d="M0 -6C-2 -44 -2 -82 -1 -116"
              stroke="#B7D9C9"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <path
              d="M-6 -42C-12 -64 -10 -86 -3 -106"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeOpacity="0.7"
            />
          </g>
        ))}

        {/* Inner 3 Broad Petals */}
        {[78, 198, 318].map((angle) => (
          <g key={`main-in-${angle}`} transform={`rotate(${angle})`}>
            <path
              d="M0 0C-34 -32 -40 -82 0 -116C40 -82 34 -32 0 0Z"
              fill={`url(#${idPrefix}-petal-white)`}
              stroke="#D6ECE2"
              strokeWidth="1.1"
            />
            <path
              d="M0 0C-13 -18 -13 -40 0 -58C13 -40 13 -18 0 0Z"
              fill={`url(#${idPrefix}-throat)`}
            />
            <path
              d="M0 -8C0 -42 0 -76 0 -108"
              stroke="#C5E2D4"
              strokeWidth="1.2"
              strokeOpacity="0.75"
            />
            {/* Delicate freckle dots near throat */}
            <circle cx="-5" cy="-24" r="1.2" fill="#8FBAA6" opacity="0.6" />
            <circle cx="5" cy="-28" r="1.1" fill="#8FBAA6" opacity="0.6" />
            <circle cx="-2" cy="-34" r="1" fill="#8FBAA6" opacity="0.5" />
          </g>
        ))}

        {/* Radiating Filaments & Anthers */}
        {[-48, -22, 6, 34, 62, 155].map((angle, idx) => (
          <g key={`main-st-${idx}`} transform={`rotate(${angle})`}>
            <path
              d="M0 0Q8 -28 3 -52"
              stroke="#8EB7A4"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <ellipse
              cx="3"
              cy="-54"
              rx="4.2"
              ry="2.1"
              transform="rotate(-20 3 -54)"
              fill="#D4AD62"
            />
          </g>
        ))}

        {/* Central Pistil */}
        <path
          d="M0 0Q-4 -20 -1 -38"
          stroke="#6A9884"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="-1" cy="-39" r="3.4" fill="#87B39F" />
        <circle cx="0" cy="0" r="6" fill="#A4CBB9" />
      </g>
    </svg>
  );
}

function EdgeSprig({ idPrefix }: { idPrefix: string }) {
  return (
    <svg
      viewBox="0 0 180 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full opacity-85"
    >
      <defs>
        <linearGradient
          id={`${idPrefix}-sprig-leaf`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#9EC3B2" />
          <stop offset="100%" stopColor="#5D8A77" />
        </linearGradient>
      </defs>
      <path
        d="M12 220C28 164 46 106 72 46"
        stroke="#669380"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M36 146C14 128 8 102 18 82C36 98 44 122 36 146Z"
        fill={`url(#${idPrefix}-sprig-leaf)`}
      />
      <path
        d="M48 114C74 102 98 108 114 124C90 134 64 130 48 114Z"
        fill={`url(#${idPrefix}-sprig-leaf)`}
      />
      <path
        d="M64 68C48 44 52 20 68 8C78 28 78 50 64 68Z"
        fill="#F6FBF8"
        stroke="#C5E2D5"
        strokeWidth="1"
      />
    </svg>
  );
}

export function LilyBorders({ screen }: LilyBordersProps) {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const shiftXPositive = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const shiftYPositive = useTransform(springY, [-0.5, 0.5], [-10, 10]);
  const shiftXNegative = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const shiftYNegative = useTransform(springY, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReducedMotion, pointerX, pointerY]);

  const isExpanded = screen !== "welcome";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {/* Top-Left Lily Cluster */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: shiftXPositive, y: shiftYPositive }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                x: isExpanded ? -22 : 0,
                y: isExpanded ? -18 : 0,
                rotate: isExpanded ? -4 : 0,
                scale: isExpanded ? 0.94 : 1,
              }
        }
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="absolute -top-8 -left-8 h-40 w-40 sm:-top-10 sm:-left-10 sm:h-56 sm:w-56 md:h-68 md:w-68 lg:h-80 lg:w-80"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [-1.4, 1.4, -1.4], y: [-3, 3, -3] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full origin-top-left"
        >
          <WhiteLilyCluster idPrefix="tl" />
        </motion.div>
      </motion.div>

      {/* Top-Right Lily Cluster */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: shiftXNegative, y: shiftYPositive }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                x: isExpanded ? 22 : 0,
                y: isExpanded ? -18 : 0,
                rotate: isExpanded ? 4 : 0,
                scale: isExpanded ? 0.94 : 1,
              }
        }
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="absolute -top-8 -right-8 h-40 w-40 sm:-top-10 sm:-right-10 sm:h-56 sm:w-56 md:h-68 md:w-68 lg:h-80 lg:w-80"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [1.3, -1.5, 1.3], y: [2, -4, 2] }
          }
          transition={{ duration: 10.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full origin-top-right"
        >
          <div className="h-full w-full -scale-x-100">
            <WhiteLilyCluster idPrefix="tr" />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom-Left Lily Cluster */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: shiftXPositive, y: shiftYNegative }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                x: isExpanded ? -20 : 0,
                y: isExpanded ? 20 : 0,
                rotate: isExpanded ? 3 : 0,
                scale: isExpanded ? 0.94 : 1,
              }
        }
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="absolute -bottom-8 -left-8 h-40 w-40 sm:-bottom-10 sm:-left-10 sm:h-56 sm:w-56 md:h-68 md:w-68 lg:h-80 lg:w-80"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [1.1, -1.3, 1.1], y: [3, -3, 3] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full origin-bottom-left"
        >
          <div className="h-full w-full -scale-y-100">
            <WhiteLilyCluster idPrefix="bl" />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom-Right Lily Cluster */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: shiftXNegative, y: shiftYNegative }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                x: isExpanded ? 20 : 0,
                y: isExpanded ? 20 : 0,
                rotate: isExpanded ? -3 : 0,
                scale: isExpanded ? 0.94 : 1,
              }
        }
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="absolute -right-8 -bottom-8 h-40 w-40 sm:-right-10 sm:-bottom-10 sm:h-56 sm:w-56 md:h-68 md:w-68 lg:h-80 lg:w-80"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [-1.2, 1.4, -1.2], y: [-2, 4, -2] }
          }
          transition={{ duration: 9.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full origin-bottom-right"
        >
          <div className="h-full w-full -scale-x-100 -scale-y-100">
            <WhiteLilyCluster idPrefix="br" />
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle Side Foliage Sprigs on Wide Desktop Only */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: isExpanded ? -14 : 0,
                rotate: [-1.5, 1.5, -1.5],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -left-4 hidden h-48 w-36 -translate-y-1/2 xl:block"
      >
        <EdgeSprig idPrefix="left-sprig" />
      </motion.div>

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: isExpanded ? 14 : 0,
                rotate: [1.5, -1.5, 1.5],
              }
        }
        transition={{ duration: 12.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -right-4 hidden h-48 w-36 -translate-y-1/2 xl:block"
      >
        <div className="h-full w-full -scale-x-100">
          <EdgeSprig idPrefix="right-sprig" />
        </div>
      </motion.div>
    </div>
  );
}
