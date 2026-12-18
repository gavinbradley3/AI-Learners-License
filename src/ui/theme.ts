import type { ModuleId } from "../types";

/** The five stops on the route: four modules and the road test. */
export type Track = ModuleId | "final";

export interface TrackTheme {
  /** CSS colour expression for the track's sign colour. */
  color: string;
  /** Position on the route, 1-based. */
  stop: number;
  /** Short spoken name of the sign, used as the emblem's accessible label where one is needed. */
  signName: string;
}

export const TRACK_THEME: Record<Track, TrackTheme> = {
  module1: { color: "var(--m1)", stop: 1, signName: "Lane line sign" },
  module2: { color: "var(--m2)", stop: 2, signName: "Route guide sign" },
  module3: { color: "var(--m3)", stop: 3, signName: "Check sign" },
  module4: { color: "var(--m4)", stop: 4, signName: "Boundary sign" },
  final: { color: "var(--m5)", stop: 5, signName: "Learner plate" },
};

/** Inline style that sets the module accent for everything inside it. */
export function accentStyle(track: Track): React.CSSProperties {
  return { ["--accent" as string]: TRACK_THEME[track].color };
}

/**
 * Presentation-only: which lesson screens get a purpose-built diagram instead of the
 * module sign. Keyed by authored screen id; the screen content itself is untouched.
 */
export const SCREEN_DIAGRAMS: Record<string, "fiveCheck3" | "fiveCheck5" | "stopCheckConfirm" | "helpLevels"> = {
  "M1-9": "fiveCheck3",
  "M4-7": "fiveCheck5",
  "M3-4": "stopCheckConfirm",
  "M2-5": "helpLevels",
};

/** Lesson screens that carry a scene illustration of their own (from src/assets/art). */
export const SCREEN_ART: Record<string, "struggle" | "privacy"> = {
  "M1-3": "struggle",
  "M4-4": "privacy",
};

/**
 * Lesson screens with a dedicated presentation. The words still come from src/data; this
 * only chooses how they are laid out. A screen whose data no longer fits falls back to
 * the plain layout.
 */
export const SCREEN_FEATURES: Record<string, "promptAnatomy" | "redaction"> = {
  "M2-3": "promptAnatomy",
  "M4-4": "redaction",
};
