import type { ReactNode } from "react";
import type { Track } from "../ui/theme";
import { TRACK_THEME } from "../ui/theme";
import { fiveCheck } from "../data/copy";
import styles from "./Signs.module.css";

/**
 * The course's sign system. Each module is a road sign whose shape says what kind of
 * thinking it teaches: a lane line, a route arrow, a check octagon, a boundary diamond,
 * and the learner plate for the road test. Pure SVG, so it is crisp at any zoom and
 * costs nothing to load.
 */

interface SignProps {
  track: Track;
  size?: number;
  /** Give it a label only when the sign carries meaning not already in nearby text. */
  label?: string;
  className?: string;
}

const W = "var(--paper)";

function SignShape({ track }: { track: Track }) {
  const c = TRACK_THEME[track].color;
  switch (track) {
    case "module1":
      // Square sign: a solid line beside a dashed lane line. "Where's the line?"
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="12" fill={c} />
          <rect x="11" y="11" width="78" height="78" rx="8" fill="none" stroke={W} strokeWidth="2.5" />
          <rect x="34" y="18" width="7" height="64" rx="2" fill={W} />
          <g fill="var(--signal)">
            <rect x="57" y="18" width="7" height="13" rx="2" />
            <rect x="57" y="43.5" width="7" height="13" rx="2" />
            <rect x="57" y="69" width="7" height="13" rx="2" />
          </g>
        </>
      );
    case "module2":
      // Round guide sign: a route arrow that bends toward the goal. "Make AI coach you."
      return (
        <>
          <circle cx="50" cy="50" r="44" fill={c} />
          <circle cx="50" cy="50" r="38" fill="none" stroke={W} strokeWidth="2.5" />
          <path d="M32 74 V54 C32 42 40 36 52 36 H62" fill="none" stroke={W} strokeWidth="9" strokeLinecap="round" />
          <path d="M58 24 L74 36 L58 48 Z" fill={W} strokeLinejoin="round" stroke={W} strokeWidth="3" />
          <circle cx="32" cy="76" r="6" fill="var(--signal)" />
        </>
      );
    case "module3":
      // Octagon with a check: Stop, check, confirm.
      return (
        <>
          <path d="M33 6 H67 L94 33 V67 L67 94 H33 L6 67 V33 Z" fill={c} />
          <path d="M35 12 H65 L88 35 V65 L65 88 H35 L12 65 V35 Z" fill="none" stroke={W} strokeWidth="2.5" />
          <path d="M30 52 L44 66 L71 36" fill="none" stroke={W} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "module4":
      // Warning diamond with a barrier gate: know where the boundary is.
      return (
        <>
          <rect x="18" y="18" width="64" height="64" rx="9" transform="rotate(45 50 50)" fill={c} />
          <rect x="23" y="23" width="54" height="54" rx="6" transform="rotate(45 50 50)" fill="none" stroke={W} strokeWidth="2.5" />
          <rect x="27" y="45" width="46" height="10" rx="2" fill={W} />
          <g fill="var(--signal)">
            <rect x="33" y="45" width="6" height="10" />
            <rect x="47" y="45" width="6" height="10" />
            <rect x="61" y="45" width="6" height="10" />
          </g>
          <rect x="27" y="45" width="4" height="22" rx="1.5" fill={W} />
          <rect x="69" y="45" width="4" height="22" rx="1.5" fill={W} />
        </>
      );
    case "final":
    default:
      // The learner plate: the course's own mark, and the road test.
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="12" fill="var(--signal)" />
          <rect x="6" y="6" width="88" height="88" rx="12" fill="none" stroke="var(--ink)" strokeWidth="4" />
          <path d="M34 22 H48 V66 H70 V78 H34 Z" fill="var(--ink)" />
        </>
      );
  }
}

export function Sign({ track, size = 72, label, className }: SignProps) {
  return (
    <svg
      className={[styles.sign, className].filter(Boolean).join(" ")}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <SignShape track={track} />
    </svg>
  );
}

/** The brand mark: a learner plate. */
export function LearnerPlate({ size = 36 }: { size?: number }) {
  return <Sign track="final" size={size} />;
}

/* ---------------------------------------------------------------------------
   Diagrams for specific lesson screens. Each one draws the idea of the screen
   so the student sees the structure before reading the words.
   --------------------------------------------------------------------------- */

const CHECK_ICONS: ReactNode[] = [
  // Allowed? The assignment instructions on a clipboard (a question, never a pass mark)
  <g key="a">
    <rect x="15" y="14" width="20" height="25" rx="2.5" />
    <path d="M21 14 V11 H29 V14" />
    <path d="M20 23 H30 M20 29 H27" />
  </g>,
  // Goal? A target
  <g key="g">
    <circle cx="25" cy="25" r="12" />
    <circle cx="25" cy="25" r="4.5" />
  </g>,
  // Still me? A pencil
  <g key="s">
    <path d="M15 35 L17 28 L31 14 L36 19 L22 33 Z" />
    <path d="M28 17 L33 22" />
  </g>,
  // Check it? A magnifier
  <g key="c">
    <circle cx="22" cy="22" r="9" />
    <path d="M29 29 L37 37" />
  </g>,
  // Private? A lock
  <g key="p">
    <rect x="15" y="23" width="20" height="14" rx="2.5" />
    <path d="M19 23 V18 A6 6 0 0 1 31 18 V23" />
  </g>,
];

/** The 5-Check as a strip of signs; `upTo` lights the checks a module has introduced. */
export function FiveCheckStrip({ upTo = 5, compact = false }: { upTo?: number; compact?: boolean }) {
  return (
    <ol className={[styles.fiveCheck, compact ? styles.fiveCheckCompact : ""].join(" ")} aria-label="The 5-Check">
      {fiveCheck.items.map((item, i) => {
        const on = i < upTo;
        return (
          <li key={item.label} className={on ? styles.checkOn : styles.checkOff} style={{ ["--i" as string]: i }}>
            <svg viewBox="0 0 50 50" aria-hidden="true" focusable="false" className={styles.checkIcon}>
              <rect x="2" y="2" width="46" height="46" rx="10" className={styles.checkPlate} />
              <g className={styles.checkGlyph}>{CHECK_ICONS[i]}</g>
            </svg>
            <span className={styles.checkLabel}>{item.label}</span>
            {!on && <span className="visually-hidden">(comes later)</span>}
          </li>
        );
      })}
    </ol>
  );
}

/** Stop, Check, Confirm as three signs on one road. */
export function StopCheckConfirm() {
  const steps = ["Stop", "Check", "Confirm"];
  return (
    <ol className={styles.scc} aria-label="Stop, check, confirm">
      {steps.map((s, i) => (
        <li key={s} style={{ ["--i" as string]: i }}>
          <span className={styles.sccShape} data-step={i} aria-hidden="true" />
          <span className={styles.sccLabel}>{s}</span>
        </li>
      ))}
    </ol>
  );
}

/** Help in levels: a staircase from the lightest help to the most. */
export function HelpLevels() {
  const steps = ["Question", "Hint", "Example", "Explanation"];
  return (
    <ol className={styles.levels} aria-label="Levels of help, lightest first">
      {steps.map((s, i) => (
        <li key={s} style={{ ["--i" as string]: i }}>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}
