/**
 * ============================================================================
 * "US" MOMENTS DATA — EASY TO UPDATE
 * ============================================================================
 * Five special moments that felt unmistakably "us".
 * Replace each `title` and `moment` with your real memories whenever ready.
 * ============================================================================
 */

export interface UsMoment {
  id: number;
  label: string;
  title: string;
  moment: string;
  tiltDeg: number;
}

export const US_MOMENTS: UsMoment[] = [
  {
    id: 1,
    label: "Moment 01",
    title: "Moment #01",
    moment:
      "Placeholder for our first moment — share the memory here and it will appear when she flips this card.",
    tiltDeg: -4.5,
  },
  {
    id: 2,
    label: "Moment 02",
    title: "Moment #02",
    moment:
      "Placeholder for our second moment — waiting for your favorite story of us.",
    tiltDeg: 3.5,
  },
  {
    id: 3,
    label: "Moment 03",
    title: "Moment #03",
    moment:
      "Placeholder for our third moment — a quiet detail or laugh that felt unmistakably ours.",
    tiltDeg: -2.8,
  },
  {
    id: 4,
    label: "Moment 04",
    title: "Moment #04",
    moment:
      "Placeholder for our fourth moment — a memory you never want to forget.",
    tiltDeg: 4.2,
  },
  {
    id: 5,
    label: "Moment 05",
    title: "Moment #05",
    moment:
      "Placeholder for our fifth moment — another little spark that made us, us.",
    tiltDeg: -3.6,
  },
];
