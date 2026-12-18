import { useState } from "react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { QuestionCard } from "../components/QuestionCard";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { Sign } from "../components/Signs";
import { preCheckIntro, preCheckComplete } from "../data/copy";
import { useCourse } from "../state/CourseContext";
import { useCourseActions } from "../state/useCourseActions";
import styles from "./Screens.module.css";

/** A warning-diamond badge that says, in words, that nothing here is marked. */
function NotMarkedBadge() {
  return (
    <div className={styles.diamondBadge} aria-hidden="true">
      <span>
        Not
        <br />
        marked
      </span>
    </div>
  );
}

export function PreCheckScreen() {
  const { state, content } = useCourse();
  const actions = useCourseActions();
  const [introDismissed, setIntroDismissed] = useState(false);

  const answeredCount = state.preCheck.answers.length;
  const isComplete = state.preCheck.status === "completed";

  if (isComplete) {
    return (
      <Card
        headingLevel="h1"
        variant="success"
        eyebrow="Pre-check"
        heading="Pre-check complete"
        art={<Sign track="final" size={104} />}
      >
        <p className={styles.lead}>{preCheckComplete.message}</p>
        <div className="actions-row">
          <Button onClick={() => actions.goTo("courseMap")}>{preCheckComplete.continueLabel}</Button>
        </div>
      </Card>
    );
  }

  if (!introDismissed && answeredCount === 0) {
    return (
      <Card
        headingLevel="h1"
        variant="teaching"
        eyebrow="Before you start"
        heading={preCheckIntro.heading}
        art={<NotMarkedBadge />}
      >
        <ul className={styles.ruleList}>
          {preCheckIntro.body.map((line, i) => (
            <li key={i} style={{ ["--i" as string]: i }}>
              {line}
            </li>
          ))}
        </ul>
        <div className="actions-row">
          <Button onClick={() => setIntroDismissed(true)}>Start</Button>
        </div>
      </Card>
    );
  }

  const question = content.preCheck[answeredCount];

  return (
    <Card
      headingLevel="h1"
      variant="practice"
      eyebrow="Pre-check, not marked"
      heading="What Would You Do?"
      art={<NotMarkedBadge />}
    >
      <ProgressIndicator
        label={`Question ${answeredCount + 1} of ${content.preCheck.length}`}
        current={answeredCount + 1}
        total={content.preCheck.length}
      />
      <div className="spaced-top">
        <QuestionCard
          key={question.id}
          prompt={question.stem}
          options={question.options.map((text) => ({ text }))}
          correctIndex={question.correctIndex}
          revealCorrectness={false}
          shuffleSeed={question.id}
          onContinue={({ correct }) => {
            actions.answerPreCheck(question.id, correct);
            if (answeredCount + 1 === content.preCheck.length) {
              actions.finishPreCheck();
            }
          }}
        />
      </div>
    </Card>
  );
}
