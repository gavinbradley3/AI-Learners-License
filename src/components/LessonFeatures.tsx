import type { ReactNode } from "react";
import type { ContextBlock, InfoSection } from "../types";
import { useReveal } from "../ui/reveal";
import styles from "./LessonFeatures.module.css";

/*
 * Presentation for a few lesson screens that teach better as a picture than as a list.
 * Every component here renders text that already lives in src/data; nothing is
 * hidden behind a click or hover, and every animation is a one-time arrival that
 * the reduced-motion settings switch off.
 */

type BulletGroup = NonNullable<InfoSection["bulletGroups"]>[number];

/** Headed one-line groups (job name plus an example request) read as a set of roles. */
export function isJobSet(groups: readonly BulletGroup[] | undefined): boolean {
  return Boolean(groups && groups.length >= 3 && groups.every((g) => g.heading && g.items.length === 1));
}

const JOB_ICONS: Record<string, ReactNode> = {
  tutor: (
    // open book
    <path d="M4 7c3-1.5 6-1.5 10 0v16c-4-1.5-7-1.5-10 0Zm10 0c4-1.5 7-1.5 10 0v16c-3-1.5-6-1.5-10 0" />
  ),
  coach: (
    // whistle on a lanyard
    <path d="M6 13a5 5 0 1 0 10 0V9H6Zm10-4h7l1 4h-8M9 9V6a4 4 0 0 1 8 0" />
  ),
  "practice partner": (
    // two speech bubbles taking turns
    <path d="M4 6h12v8H9l-4 3v-3H4Zm8 11h7v-6h5v8h-1v3l-4-3h-7Z" />
  ),
  "feedback tool": (
    // page with a margin note
    <path d="M6 4h11l4 4v16H6Zm4 7h7M10 15h5m6-7h-4V4M2 13h4m-4 4h4" />
  ),
};

export function JobSet({ groups }: { groups: readonly BulletGroup[] }) {
  const [ref, reveal] = useReveal<HTMLUListElement>(0.2);
  return (
    <ul className={styles.jobs} ref={ref} data-reveal={reveal}>
      {groups.map((g, i) => {
        const icon = JOB_ICONS[(g.heading ?? "").toLowerCase()];
        return (
          <li key={i} className={styles.job} style={{ ["--i" as string]: i }}>
            {icon && (
              <svg className={styles.jobIcon} viewBox="0 0 28 28" aria-hidden="true">
                {icon}
              </svg>
            )}
            <span className={styles.jobName}>{g.heading}</span>
            <span className={styles.jobExample}>{g.items[0]}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Splits a request into its sentences, keeping the closing punctuation on each. */
function sentences(text: string): string[] {
  return text.match(/[^.!?]+[.!?]+["”’]?\s*/g)?.map((s) => s.trim()) ?? [text];
}

function quoteText(block: ContextBlock | undefined): string | null {
  return block && typeof block !== "string" ? block.quote : null;
}

/**
 * "Improve the prompt": the weak request, then the better one broken into its parts, each
 * part numbered against the checklist it satisfies. Numbers and labels carry the mapping,
 * so it never depends on colour. Only used when the data has the expected shape.
 */
export function PromptAnatomy({ blocks, checklist }: { blocks: readonly ContextBlock[]; checklist: BulletGroup }) {
  const [ref, reveal] = useReveal<HTMLDivElement>(0.3);
  const quotes = blocks.map(quoteText).filter((q): q is string => Boolean(q));
  const [weak, better] = quotes;
  const parts = better ? sentences(better) : [];
  if (!weak || parts.length !== checklist.items.length) return null;

  return (
    <div className={styles.anatomy} ref={ref} data-reveal={reveal}>
      <div className={styles.weak}>
        <p className={styles.anatomyLabel}>Weak</p>
        <p className={styles.weakText}>{weak}</p>
      </div>
      <div className={styles.better}>
        <p className={styles.anatomyLabel}>Better</p>
        <p className={styles.betterText}>
          {parts.map((part, i) => (
            <span key={i} className={styles.part} style={{ ["--i" as string]: i }}>
              <sup className={styles.partNum}>{i + 1}</sup>
              <mark>{part}</mark>{" "}
            </span>
          ))}
        </p>
      </div>
      <div className={styles.checklist}>
        {checklist.heading && <p className={styles.anatomyLabel}>{checklist.heading}</p>}
        <ol>
          {checklist.items.map((item, i) => (
            <li key={i} style={{ ["--i" as string]: i }}>
              <span className={styles.checkNum} aria-hidden="true">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/**
 * Privacy: one request with a private detail in it, and the same request once that detail
 * is blacked out. The details are obviously made up; nothing resembles a real student.
 */
export function RedactionDemo() {
  const [ref, reveal] = useReveal<HTMLDivElement>(0.4);
  return (
    <figure className={styles.redaction} ref={ref} data-reveal={reveal}>
      <figcaption className={styles.anatomyLabel}>Same request, private part removed</figcaption>
      <p className={styles.request}>
        Plan a safe walking route to school from{" "}
        <span className={styles.secret}>
          <span className={styles.secretText}>14 Sample Street</span>
          <span className={styles.bar} aria-hidden="true" />
          <span className="visually-hidden"> (blacked out)</span>
        </span>
        . I'll check the route with a parent.
      </p>
      <p className={styles.redactionNote}>The request still works without the address.</p>
    </figure>
  );
}

/** Build a Better Request: the stem and the chosen ending read back as one request. */
export function ComposedRequest({ stem, ending }: { stem: string; ending: string }) {
  const start = stem.replace(/[….\s]+$/u, "");
  const rest = ending.replace(/^[….\s]+/u, "");
  return (
    <p className={styles.composed}>
      <span className={styles.composedLabel}>Your request</span>
      <span className={styles.composedText}>
        “{start}, <mark>{rest}</mark>”
      </span>
    </p>
  );
}
