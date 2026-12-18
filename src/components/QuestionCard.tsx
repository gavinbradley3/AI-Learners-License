import { useEffect, useMemo, useRef, useState } from "react";
import { ChoiceList } from "./ChoiceList";
import { ContextBlocks } from "./ContextBlocks";
import { FeedbackBanner } from "./FeedbackBanner";
import { Button } from "./Button";
import { ComposedRequest } from "./LessonFeatures";
import { presentOptions } from "../logic/optionOrder";
import type { ContextBlock } from "../types";
import styles from "./QuestionCard.module.css";

export interface QuestionCardOption {
  text: string;
  feedback?: string;
}

export interface QuestionCardProps {
  eyebrow?: string;
  context?: readonly ContextBlock[];
  prompt: string;
  options: readonly QuestionCardOption[];
  correctIndex: number;
  /** false hides correct/incorrect feedback entirely (used only by the ungraded pre-check). */
  revealCorrectness?: boolean;
  /**
   * When provided, options are displayed in a deterministic shuffled order derived from
   * this seed. Build it from already-persisted values (question id + attempt count) so a
   * refresh reproduces the same order and a retry gets a new one. Omit to keep authored order.
   */
  shuffleSeed?: string;
  continueLabel?: string;
  /**
   * Authored index of an option already locked for this question (restored from saved
   * progress). When set, the card opens with that choice selected and its feedback shown.
   */
  lockedSourceIndex?: number | null;
  /** Called once, with the authored option index, the moment a choice is made. */
  onLock?: (sourceIndex: number) => void;
  /** Marked questions: the choices arrive together, with no per-option stagger. */
  calm?: boolean;
  /**
   * Build a Better Request: the prompt is the start of a request and each option its ending.
   * Once a choice is made, the whole request is read back as one sentence.
   */
  composeWith?: string;
  onContinue: (result: { correct: boolean }) => void;
}

/**
 * A single answer-once question: selecting a choice locks it immediately, shows inline
 * feedback (unless revealCorrectness is false), then an explicit Continue advances.
 * Give this component a fresh `key` per question so React remounts state cleanly —
 * it never resets itself internally.
 */
export function QuestionCard({
  eyebrow,
  context,
  prompt,
  options,
  correctIndex,
  revealCorrectness = true,
  shuffleSeed,
  continueLabel = "Continue",
  lockedSourceIndex = null,
  onLock,
  calm = false,
  composeWith,
  onContinue,
}: QuestionCardProps) {
  const hasContinuedRef = useRef(false);
  const continueRef = useRef<HTMLDivElement>(null);
  const restored = useRef(lockedSourceIndex !== null);
  const promptRef = useRef<HTMLParagraphElement>(null);

  // A new question replaces the Continue button that was just pressed. If that left focus
  // on the page itself, put it on the new question so keyboard and screen-reader users
  // continue from here instead of from the top of the page.
  useEffect(() => {
    const active = document.activeElement;
    if (!active || active === document.body) promptRef.current?.focus({ preventScroll: true });
  }, []);

  // Whole option objects move together, so feedback stays attached to its own answer.
  const presented = useMemo(
    () =>
      shuffleSeed
        ? presentOptions(options, correctIndex, shuffleSeed)
        : { options: [...options], correctIndex, sourceIndex: options.map((_, i) => i) },
    [options, correctIndex, shuffleSeed],
  );

  const [selectedIndex, setSelectedIndex] = useState<number | null>(() => {
    if (lockedSourceIndex === null) return null;
    const displayed = presented.sourceIndex.indexOf(lockedSourceIndex);
    return displayed >= 0 ? displayed : null;
  });

  const handleSelect = (index: number) => {
    if (selectedIndex !== null) return;
    setSelectedIndex(index);
    onLock?.(presented.sourceIndex[index]);
  };

  // Feedback appears below the choices. Scroll only as far as needed to show Continue,
  // and not at all when the student arrives on an already-locked question.
  useEffect(() => {
    if (selectedIndex === null || restored.current) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    // Focus goes to Continue, the next step; the feedback is announced by its live region.
    continueRef.current?.querySelector("button")?.focus({ preventScroll: true });
    continueRef.current?.scrollIntoView?.({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [selectedIndex]);

  const handleContinue = () => {
    if (selectedIndex === null || hasContinuedRef.current) return;
    hasContinuedRef.current = true;
    onContinue({ correct: selectedIndex === presented.correctIndex });
  };

  const selected = selectedIndex !== null ? presented.options[selectedIndex] : null;

  return (
    <div className={styles.panel}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      {context?.length ? (
        <div className={styles.context}>
          <ContextBlocks blocks={context} />
        </div>
      ) : null}
      <p className={styles.prompt} ref={promptRef} tabIndex={-1}>
        {prompt}
      </p>
      <ChoiceList
        options={presented.options.map((o) => o.text)}
        selectedIndex={selectedIndex}
        correctIndex={revealCorrectness ? presented.correctIndex : null}
        onSelect={handleSelect}
        calm={calm}
      />
      {composeWith && selected && <ComposedRequest stem={composeWith} ending={selected.text} />}
      {revealCorrectness && selected && (
        <FeedbackBanner
          correct={selectedIndex === presented.correctIndex}
          text={selected.feedback ?? ""}
        />
      )}
      {selectedIndex !== null && (
        <div className={styles.continueRow} ref={continueRef}>
          <Button onClick={handleContinue}>{continueLabel}</Button>
        </div>
      )}
    </div>
  );
}
