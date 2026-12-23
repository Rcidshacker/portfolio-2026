import { projects } from "./data";

/** World units: the painting is 700 tall (same space as the original shan-shui-inf viewBox). */
export const WORLD_H = 700;
/** Widest viewport (in world units) we ever need to cover; 21:9 at height 700. */
export const VW_MAX = 1700;

/** One peak per project, left to right. Featured projects get the taller peaks. */
export const PROJECT_X0 = 4300;
export const PROJECT_STEP = 760;
/** Everything right of the peaks is placed from the last one, so adding a project just lengthens the scroll. */
const LAST_PEAK = PROJECT_X0 + (projects.length - 1) * PROJECT_STEP;
export const WORLD_W = LAST_PEAK + 6180;

export type StationId = "hero" | "about" | "projects" | "skills" | "recognition" | "contact";

export interface Station {
  id: StationId;
  /** World x of the station's centre, in near-band units. */
  x: number;
  jp: string;
  label: string;
}

export const STATIONS: Station[] = [
  { id: "hero", x: 800, jp: "序", label: "Prologue" },
  { id: "about", x: 2700, jp: "人", label: "About" },
  { id: "projects", x: PROJECT_X0, jp: "作", label: "Projects" },
  { id: "skills", x: LAST_PEAK + 1280, jp: "技", label: "Skills" },
  { id: "recognition", x: LAST_PEAK + 3180, jp: "賞", label: "Recognition" },
  { id: "contact", x: LAST_PEAK + 5180, jp: "結", label: "Contact" },
];

export const projectPeaks = projects.map((p, i) => ({
  index: i,
  title: p.title,
  featured: !!p.featured,
  x: PROJECT_X0 + i * PROJECT_STEP,
}));

/** Camera scroll range (world x of the left edge of the viewport). */
export const stationById = (id: StationId) => STATIONS.find((s) => s.id === id)!;
