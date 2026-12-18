import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { pilotSummary } from "../data/copy";
import { MODULE_IDS } from "../types";
import { useCourse } from "../state/CourseContext";
import { useCourseActions } from "../state/useCourseActions";
import { Sign } from "../components/Signs";
import styles from "./Screens.module.css";

export function PilotSummaryScreen() {
  const { state } = useCourse();
  const actions = useCourseActions();

  const totalRetries = MODULE_IDS.reduce(
    (sum, id) => sum + Math.max(0, state.modules[id].attemptCount - 1),
    0,
  );

  // The exact score is known now that attempts record it; older progress saved before that
  // field existed still clears, so fall back to what the pass threshold guarantees.
  const finalScoreText =
    state.final.status !== "cleared"
      ? "Not yet earned"
      : state.final.lastScore !== undefined && state.final.lastTotal !== undefined
        ? `${state.final.lastScore} of ${state.final.lastTotal}`
        : "10 or more of 12";

  return (
    <Card
      headingLevel="h1"
      variant="success"
      eyebrow="Course complete"
      heading={pilotSummary.heading}
      kicker="Your trip log"
      art={<Sign track="final" size={104} />}
    >
      <dl className={styles.log}>
        {state.preCheck.status === "completed" && (
          <div>
            <dt>{pilotSummary.preCheckScoreLabel}</dt>
            <dd>{state.preCheck.score} of 5</dd>
          </div>
        )}
        <div>
          <dt>{pilotSummary.finalScoreLabel}</dt>
          <dd>{finalScoreText}</dd>
        </div>
        <div>
          <dt>{pilotSummary.retriesLabel}</dt>
          <dd>{totalRetries}</dd>
        </div>
        <div>
          <dt>{pilotSummary.licenceEarnedLabel}</dt>
          <dd>{state.licenceEarned ? "Yes" : "Not yet"}</dd>
        </div>
      </dl>
      <p className={styles.note}>{pilotSummary.note}</p>
      <div className="actions-row">
        <Button onClick={() => actions.goTo("licence")}>View My Licence</Button>
      </div>
    </Card>
  );
}
