import styles from "./FeedbackBanner.module.css";

export interface FeedbackBannerProps {
  correct: boolean;
  correctLabel?: string;
  incorrectLabel?: string;
  text: string;
}

export function FeedbackBanner({
  correct,
  text,
  correctLabel = "Correct",
  incorrectLabel = "Not quite",
}: FeedbackBannerProps) {
  const classes = [styles.banner, correct ? styles.correct : styles.incorrect].join(" ");
  return (
    <div className={classes} role="status" aria-live="polite">
      <span className={styles.badge} aria-hidden="true">
        {correct ? (
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M5 12.5 L10 17.5 L19 7" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M7 7 L17 17 M17 7 L7 17" />
          </svg>
        )}
      </span>
      <div className={styles.copy}>
        <p className={styles.status}>{correct ? correctLabel : incorrectLabel}</p>
        <p className={styles.text}>{text}</p>
      </div>
    </div>
  );
}
