import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { QuestionCard } from "../components/QuestionCard";
import { CorrectionCard } from "../components/CorrectionCard";
import { finalIntro, finalRetry } from "../data/copy";
import { useCourse } from "../state/CourseContext";
import screenStyles from "./Screens.module.css";
import { useCourseActions } from "../state/useCourseActions";
import { PATTERN_LABELS, type FinalQuestion } from "../types";
import { ArtImage } from "../components/ArtImage";
import { FiveCheckStrip, Sign } from "../components/Signs";
import { Milestone } from "../components/Milestone";
import { accentStyle } from "../ui/theme";
import styles from "./Screens.module.css";

function topMissedCategories(missedConcepts: readonly string[], bank: readonly FinalQuestion[]): string[] {
  const conceptToCategory = new Map(bank.map((q) => [q.concept, q.category] as const));
  const counts = new Map<string, number>();
  for (const concept of missedConcepts) {
    const category = conceptToCategory.get(concept);
    if (!category) continue;
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([category]) => category);
}

export function FinalChallengeScreen() {
  return (
    <div style={accentStyle("final")}>
      <FinalChallengeBody />
    </div>
  );
}

function FinalChallengeBody() {
  const { state, content } = useCourse();
  const actions = useCourseActions();
  const finalState = state.final;

  if (finalState.phase === "content") {
    return (
      <Card
        headingLevel="h1"
        variant="teaching"
        eyebrow="Before you start"
        heading={finalIntro.heading}
        kicker="Stop 5: the road test. No parallel parking."
        art={<ArtImage name="final" priority />}
        artWide
      >
        <ul className={styles.ruleList}>
          {finalIntro.body.map((line, i) => (
            <li key={i} style={{ ["--i" as string]: i }}>
              {line}
            </li>
          ))}
        </ul>
        <div className={styles.reminder}>
          <p>{finalIntro.reminder}</p>
          <FiveCheckStrip upTo={5} compact />
        </div>
        <ul className={styles.facts}>
          <li>
            <strong>10/12</strong>
            {finalIntro.requirement}
          </li>
          <li>
            <strong>Retry</strong>
            {finalIntro.retryNote}
          </li>
          <li>
            <strong>No timer</strong>
            {finalIntro.noTimer}
          </li>
        </ul>
        <div className="actions-row">
          <Button onClick={() => actions.startQuiz("final")}>{finalIntro.startLabel}</Button>
        </div>
      </Card>
    );
  }

  if (finalState.phase === "quiz" && finalState.currentAttempt) {
    const attempt = finalState.currentAttempt;
    const questionIndex = attempt.answers.length;
    const questionId = attempt.questionIds[questionIndex];
    const question = content.finalBank.find((q) => q.id === questionId)!;
    return (
      <Card
        headingLevel="h1"
        variant="assessment"
        heading="Final Challenge"
        eyebrow="Licence challenge"
        kicker="Road test, marked"
        art={<Sign track="final" size={88} />}
      >
        <ProgressIndicator
          label={`Situation ${questionIndex + 1} of ${attempt.questionIds.length}`}
          current={questionIndex + 1}
          total={attempt.questionIds.length}
        />
        <p className={screenStyles.resumeNote}>
          You can leave and come back. You'll return to this situation, and any answer you've picked stays locked.
        </p>
        <div className="spaced-top">
          <QuestionCard
            key={question.id}
            eyebrow={PATTERN_LABELS[question.pattern]}
            context={question.context}
            prompt={question.stem}
            options={question.options.map((o) => ({ text: o.text, feedback: o.feedback }))}
            correctIndex={question.correctIndex}
            shuffleSeed={`${question.id}:${finalState.attemptCount}`}
            lockedSourceIndex={attempt.pending?.questionId === question.id ? attempt.pending.sourceIndex : null}
            calm
            onLock={(sourceIndex) => actions.lockAnswer("final", question.id, sourceIndex)}
            onContinue={({ correct }) => actions.answerQuestion("final", question.id, correct)}
          />
        </div>
      </Card>
    );
  }

  if (finalState.phase === "corrections" && finalState.correctionQueue?.length) {
    const questionId = finalState.correctionQueue[0];
    const question = content.finalBank.find((q) => q.id === questionId)!;
    const wrongExplanation = question.options[question.correctIndex].feedback;
    return (
      <Card
        headingLevel="h1"
        variant="correction"
        heading="Final Challenge"
        eyebrow="Quick correction"
        kicker="A short detour. Nobody is honking."
        art={<Sign track="final" size={88} />}
      >
        <p>Let's take another look at one idea before moving on.</p>
        <div className="spaced-top">
          <CorrectionCard
            key={question.id}
            prompt={question.correction.prompt}
            options={question.correction.options}
            correctIndex={question.correction.correctIndex}
            explanation={wrongExplanation}
            shuffleSeed={`${question.id}:correction:${finalState.attemptCount}`}
            onCleared={() => actions.clearCorrection("final", questionId)}
          />
        </div>
      </Card>
    );
  }

  if (finalState.phase === "review") {
    const topCategories = topMissedCategories(finalState.lastMissedConcepts, content.finalBank);
    return (
      <Card
        headingLevel="h1"
        variant="correction"
        eyebrow="Not cleared yet"
        heading="Almost there"
        kicker="Back to the start line. You know the road better now."
        art={<Sign track="final" size={104} />}
      >
        <p className={styles.lead}>{finalRetry.message}</p>
        {topCategories.length > 0 && (
          <>
            <p className="visually-hidden">Areas to revisit: {topCategories.join(", ")}.</p>
            <p aria-hidden="true">Areas to revisit:</p>
            <ul className={styles.chips} aria-hidden="true">
              {topCategories.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </>
        )}
        <div className="actions-row">
          <Button onClick={() => actions.startQuiz("final")}>Take a new challenge</Button>
        </div>
      </Card>
    );
  }

  // cleared
  return (
    <Milestone
      track="final"
      eyebrow="Challenge complete"
      heading="Final Challenge Cleared"
      kicker="Stop 5 of 5"
      message="You've combined everything from the course. Your licence is ready."
      stampLabel="Passed"
    >
      <Button onClick={() => actions.goTo("licence")}>Continue</Button>
    </Milestone>
  );
}
