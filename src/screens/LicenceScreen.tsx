import { useEffect, useRef, useState } from "react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { LearnerPlate } from "../components/Signs";
import { licence } from "../data/copy";
import { createLicenceRecord, formatIssueDate } from "../logic/licenceCredential";
import { useCourse } from "../state/CourseContext";
import { useCourseActions } from "../state/useCourseActions";
import { useMotion } from "../ui/motion";
import styles from "./LicenceScreen.module.css";

/** The seal: a printed ring with its words set on a circle, live text rather than an image. */
function Seal() {
  return (
    <svg className={styles.seal} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <path id="seal-ring" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
      </defs>
      <circle className={styles.sealRing} cx="60" cy="60" r="56" />
      <circle className={styles.sealRingInner} cx="60" cy="60" r="31" />
      <text className={styles.sealText}>
        <textPath href="#seal-ring" startOffset="0" textLength="266" lengthAdjust="spacing">
          {`${licence.cardSealTop} ${licence.cardSealBottom} · ${licence.cardSealTop} ${licence.cardSealBottom} ·`}
        </textPath>
      </text>
      <path className={styles.sealTick} d="M45 61 L55 71 L76 49" />
    </svg>
  );
}

export function LicenceScreen() {
  const { state } = useCourse();
  const actions = useCourseActions();
  const [revealed, setRevealed] = useState(false);
  const issuedRef = useRef(false);
  const cardRef = useRef<HTMLElement>(null);

  // Issued once, on this device, the first time the student reaches this screen. Kept in
  // progress state so a refresh shows the same number the student may have already printed.
  useEffect(() => {
    if (state.licence || issuedRef.current) return;
    issuedRef.current = true;
    actions.issueLicence(createLicenceRecord());
  }, [state.licence, actions]);

  // Focus moves to the licence itself when it appears, so it is announced and the
  // student does not have to hunt for it.
  useEffect(() => {
    if (revealed) cardRef.current?.focus({ preventScroll: false });
  }, [revealed]);

  // The reveal: the card is handed over, the title prints letter by letter, the seal
  // ring draws, the tick is stamped, and a single sheen crosses the card. Under 1.6s,
  // and the buttons below are usable from the first frame.
  useMotion(
    ({ gsap, SplitText }) => {
      const card = cardRef.current;
      if (!revealed || !card) return;
      const q = (sel: string) => card.querySelector(`.${sel}`);
      const title = q(styles.licenceTitle);
      const split = title ? SplitText.create(title, { type: "chars", aria: "auto" }) : null;
      gsap
        .timeline()
        .from(card, { y: 48, rotate: -3, opacity: 0, duration: 0.6, ease: "expo.out" })
        .from(split?.chars ?? [], { yPercent: 60, opacity: 0, duration: 0.35, stagger: 0.018, ease: "power3.out" }, "-=0.3")
        .from(q(styles.sealRing), { drawSVG: "0%", duration: 0.6, ease: "paint" }, "-=0.2")
        .from(q(styles.sealText), { opacity: 0, rotate: -40, svgOrigin: "60 60", duration: 0.5, ease: "expo.out" }, "<")
        .from(q(styles.sealTick), { drawSVG: "0%", duration: 0.28, ease: "power2.in" }, "-=0.1")
        .from(card.querySelectorAll(`.${styles.skillsList} li`), { x: -10, opacity: 0, duration: 0.3, stagger: 0.05, ease: "power3.out" }, "-=0.6")
        .fromTo(q(styles.sheen), { xPercent: -120 }, { xPercent: 120, duration: 0.9, ease: "power2.inOut" }, "-=0.4");
    },
    [revealed],
  );

  const record = state.licence ?? null;

  return (
    <Card headingLevel="h1" variant="success" heading={licence.completionHeading} eyebrow="Cleared" kicker="Your route is complete">
      <div className={`screen-only ${styles.earned}`}>
        <p className={styles.intro}>{licence.intro}</p>
        <p className={styles.meansIntro}>{licence.meansIntro}</p>
        <ul className={styles.means}>
          {licence.skills.map((skill, i) => (
            <li key={i} style={{ ["--i" as string]: i }}>
              {skill}
            </li>
          ))}
        </ul>
        <div className={styles.override}>
          <p className={styles.overrideHeading}>{licence.overrideHeading}</p>
          <p>{licence.overrideBody}</p>
        </div>
        <blockquote className={styles.quote}>{licence.quote}</blockquote>
      </div>

      {!revealed && (
        <div className="actions-row">
          <Button onClick={() => setRevealed(true)}>{licence.viewLicenceLabel}</Button>
        </div>
      )}

      {revealed && (
        <>
          <section ref={cardRef} tabIndex={-1} className={styles.licenceCard} aria-label={licence.cardTitle}>
            <span className={styles.sheen} aria-hidden="true" />
            <div className={styles.band}>
              <LearnerPlate size={56} />
              <div>
                <h2 className={styles.licenceTitle}>{licence.cardTitle}</h2>
                <p className={styles.licenceKind}>Classroom learning credential</p>
              </div>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.cardMain}>
                <p className={styles.statusRow}>
                  <span className={styles.statusLabel}>Status</span>
                  <span className={styles.statusValue}>{licence.statusLabel}</span>
                </p>

                <p className={styles.skillsHeading}>{licence.cardSkillsHeading}</p>
                <ul className={styles.skillsList}>
                  {licence.cardSkills.map((skill, i) => (
                    <li key={i}>
                      <span className={styles.tick} aria-hidden="true">
                        ✓
                      </span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              <Seal />
            </div>

            {record && (
              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>{licence.cardNumberLabel}</span>
                  <span className={styles.metaValue}>{record.number}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>{licence.cardIssuedLabel}</span>
                  <span className={styles.metaValue}>{formatIssueDate(record.issuedOn)}</span>
                </span>
              </div>
            )}

            <p className={styles.restriction}>{licence.cardRestriction}</p>
            <p className={styles.licenceFooter}>{licence.cardFooter}</p>
          </section>

          <div className="actions-row">
            <Button onClick={() => actions.goTo("exitSurvey")}>{licence.continueLabel}</Button>
            <Button variant="secondary" onClick={() => window.print()}>
              {licence.printLabel}
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
