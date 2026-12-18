import { useRef, type ReactNode } from "react";
import { Card } from "./Card";
import { ArtImage } from "./ArtImage";
import { useMotion } from "../ui/motion";
import type { Track } from "../ui/theme";
import styles from "./Milestone.module.css";

export interface MilestoneProps {
  track: Track;
  eyebrow: string;
  heading: string;
  kicker?: string;
  message: string;
  stampLabel?: string;
  children?: ReactNode;
}

/**
 * A cleared module or challenge: the module's illustration with a "Cleared" stamp
 * landing on it. The stamp is a CSS entrance by default; with GSAP loaded it lands with
 * a weighted ease and the illustration takes the hit, a one-off moment that never
 * delays the buttons below it.
 */
export function Milestone({ track, eyebrow, heading, kicker, message, stampLabel = "Cleared", children }: MilestoneProps) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(
    ({ gsap }) => {
      const root = ref.current;
      if (!root) return;
      const stamp = root.querySelector(`.${styles.stamp}`);
      const plate = root.querySelector<HTMLElement>(`.${styles.plate}`);
      if (plate) plate.dataset.motion = "gsap";
      gsap
        .timeline({ delay: 0.15 })
        .from(stamp, { scale: 2.2, opacity: 0, duration: 0.42, ease: "stampLand", clearProps: "opacity" })
        .to(plate, { y: 4, duration: 0.07, ease: "power2.out", yoyo: true, repeat: 1 }, "-=0.08");
    },
    [track],
  );

  return (
    <div ref={ref}>
      <Card
        headingLevel="h1"
        variant="success"
        eyebrow={eyebrow}
        heading={heading}
        kicker={kicker}
        artWide
        art={
          <div className={styles.plate}>
            <ArtImage name={track} decorative priority />
            <span className={styles.stamp} aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M5 12.5 L10 17.5 L19 7" />
              </svg>
              {stampLabel}
            </span>
          </div>
        }
      >
        <p className={styles.message}>{message}</p>
        <div className="actions-row">{children}</div>
      </Card>
    </div>
  );
}
