import type { CSSProperties, ElementType, ReactNode } from "react";
import styles from "./Card.module.css";

/**
 * The five states of the course. Each has its own sign shape and colour in the masthead,
 * always alongside the eyebrow words, so "I am being taught" reads differently from
 * "I am being marked" without relying on colour.
 */
export type CardVariant = "teaching" | "practice" | "assessment" | "correction" | "success";

export interface CardProps {
  eyebrow?: string;
  heading?: string;
  headingLevel?: ElementType;
  headingId?: string;
  variant?: CardVariant;
  /** A short sequence mark shown when there is no art, e.g. a module number. */
  marker?: string;
  /** Context line above the heading, e.g. which module this screen belongs to. */
  kicker?: string;
  /** Sign, diagram or image for the masthead. */
  art?: ReactNode;
  /** Wide art sits beside the heading on large screens and above it on small ones. */
  artWide?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
  className?: string;
}

const PHASE_ICON: Record<CardVariant, ReactNode> = {
  // Learn: an open page
  teaching: <path d="M3 5 C6 4 8 4 10 5.5 C12 4 14 4 17 5 V15 C14 14 12 14 10 15.5 C8 14 6 14 3 15 Z M10 5.5 V15.5" />,
  // Try it: a hand-drawn arrow
  practice: <path d="M3 10 H15 M11 5.5 L15.5 10 L11 14.5" />,
  // Road test: a flag
  assessment: <path d="M5 17 V3 M5 4 H15 L12.5 7.5 L15 11 H5" />,
  // Detour: a bent arrow
  correction: <path d="M4 16 V9 C4 7 5 6 7 6 H15 M12 3 L15.5 6 L12 9" />,
  // Cleared: a tick
  success: <path d="M4 10.5 L8.5 15 L16 5.5" />,
};

export function PhaseTag({ variant, children }: { variant: CardVariant; children: ReactNode }) {
  return (
    <span className={`${styles.phase} ${styles[`phase_${variant}`]}`}>
      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" className={styles.phaseIcon}>
        {PHASE_ICON[variant]}
      </svg>
      {children}
    </span>
  );
}

export function Card({
  eyebrow,
  heading,
  headingLevel: HeadingTag = "h2",
  headingId,
  variant = "teaching",
  marker,
  kicker,
  art,
  artWide,
  style,
  children,
  className,
}: CardProps) {
  const classes = [styles.page, styles[variant], artWide ? styles.artWide : "", className]
    .filter(Boolean)
    .join(" ");
  const hasHead = Boolean(eyebrow || heading);

  return (
    <section className={classes} style={style}>
      {hasHead && (
        <header className={styles.masthead}>
          <div className={styles.headText}>
            <div className={styles.tags}>
              {eyebrow && <PhaseTag variant={variant}>{eyebrow}</PhaseTag>}
              {kicker && <span className={styles.kicker}>{kicker}</span>}
            </div>
            {heading && (
              <HeadingTag id={headingId} className={styles.heading} tabIndex={-1} data-screen-heading>
                {heading}
              </HeadingTag>
            )}
          </div>
          {art ? (
            <div className={styles.art}>{art}</div>
          ) : (
            marker && (
              <span className={styles.marker} aria-hidden="true">
                {marker}
              </span>
            )
          )}
        </header>
      )}
      {hasHead && <div className={styles.road} aria-hidden="true" />}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
