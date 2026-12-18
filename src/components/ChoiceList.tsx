import styles from "./ChoiceList.module.css";

export interface ChoiceListProps {
  options: readonly string[];
  selectedIndex: number | null;
  /** null means never reveal correctness (used for the ungraded pre-check). */
  correctIndex: number | null;
  onSelect: (index: number) => void;
  /** "scale" lays short, fixed labels (Quick Sort, Trust Meter) side by side on wide screens. */
  layout?: "list" | "scale";
  /**
   * Marked questions arrive as one calm block: no per-choice stagger, so no option ever
   * appears earlier or later than another.
   */
  calm?: boolean;
}

/** Presentation-only option letter (A, B, C, D…). Never used for scoring, which stays index/id based. */
function letterFor(index: number): string {
  return String.fromCharCode(65 + index);
}

export function ChoiceList({ options, selectedIndex, correctIndex, onSelect, layout = "list", calm = false }: ChoiceListProps) {
  const locked = selectedIndex !== null;

  return (
    <ul className={[styles.list, layout === "scale" ? styles.scale : "", calm ? styles.calm : ""].join(" ")}>
      {options.map((text, index) => {
        const isSelected = index === selectedIndex;
        const isCorrect = correctIndex !== null && index === correctIndex;
        const showResult = isSelected && correctIndex !== null;
        const statusText = showResult ? (isCorrect ? "Correct" : "Not quite") : null;
        const letter = letterFor(index);

        const classes = [
          styles.choice,
          isSelected && !showResult ? styles.selected : "",
          showResult && isCorrect ? styles.correct : "",
          showResult && !isCorrect ? styles.incorrect : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <li key={index} className={styles.item} style={{ ["--i" as string]: index }}>
            <button
              type="button"
              className={classes}
              // The picked answer stays focusable (aria-disabled) so keyboard focus is not
              // thrown back to the page when the choice locks; the others are disabled.
              disabled={locked && !isSelected}
              aria-disabled={locked && isSelected ? true : undefined}
              onClick={() => {
                if (!locked) onSelect(index);
              }}
              aria-label={
                statusText ? `${letter}. ${text}, selected, ${statusText.toLowerCase()}` : undefined
              }
            >
              <span className={styles.letter}>
                {letter}
                <span className="visually-hidden">.</span>
              </span>
              <span className={styles.label}>{text}</span>
              {statusText && (
                <span className={styles.statusTag}>
                  <span className={styles.statusIcon} aria-hidden="true">
                    {isCorrect ? "✓" : "✗"}
                  </span>
                  {statusText}
                </span>
              )}
              {isSelected && correctIndex === null && (
                <span className={styles.statusTag}>
                  <span className={styles.statusIcon} aria-hidden="true">
                    •
                  </span>
                  Your pick
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
