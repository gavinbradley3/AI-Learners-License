import { MODULE_IDS, PATTERN_LABELS, type ModuleId } from "../types";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { ModuleScreenView, BulletGroups } from "../components/ModuleScreenView";
import { QuestionCard } from "../components/QuestionCard";
import { CorrectionCard } from "../components/CorrectionCard";
import { ContextBlocks } from "../components/ContextBlocks";
import { Sign } from "../components/Signs";
import { Milestone } from "../components/Milestone";
import { ArtImage } from "../components/ArtImage";
import { useCourse } from "../state/CourseContext";
import { useCourseActions } from "../state/useCourseActions";
import { accentStyle } from "../ui/theme";
import moduleScreenStyles from "../components/ModuleScreenView.module.css";

export interface ModuleRunnerScreenProps {
  moduleId: ModuleId;
}

export function ModuleRunnerScreen({ moduleId }: ModuleRunnerScreenProps) {
  return (
    <div style={accentStyle(moduleId)}>
      <ModuleRunnerBody moduleId={moduleId} />
    </div>
  );
}

function ModuleRunnerBody({ moduleId }: ModuleRunnerScreenProps) {
  const { state, content } = useCourse();
  const actions = useCourseActions();
  const moduleState = state.modules[moduleId];
  const moduleContent = content.modules[moduleId];
  const moduleNumber = MODULE_IDS.indexOf(moduleId) + 1;
  const kicker = `Module ${moduleNumber}: ${moduleContent.title}`;

  if (moduleState.phase === "content") {
    const index = Math.min(moduleState.contentScreenIndex, moduleContent.screens.length - 1);
    const screen = moduleContent.screens[index];
    return (
      <>
        <ModuleScreenView
          key={screen.id}
          screen={screen}
          track={moduleId}
          kicker={kicker}
          opening={index === 0}
          onDone={() => {
            const next = index + 1;
            if (next < moduleContent.screens.length) {
              actions.advanceContent(moduleId, next);
            } else {
              actions.startQuiz(moduleId);
            }
          }}
        />
        <p className={moduleScreenStyles.lessonStep} role="img" aria-label={`Lesson step ${index + 1} of ${moduleContent.screens.length}`}>
          {moduleContent.screens.map((_, i) => (
            <span key={i} data-state={i < index ? "done" : i === index ? "now" : "next"} />
          ))}
        </p>
      </>
    );
  }

  if (moduleState.phase === "quiz" && moduleState.currentAttempt) {
    const attempt = moduleState.currentAttempt;
    const questionIndex = attempt.answers.length;
    const questionId = attempt.questionIds[questionIndex];
    const question = moduleContent.quizBank.find((q) => q.id === questionId)!;
    return (
      <Card
        headingLevel="h1"
        variant="assessment"
        heading={moduleContent.title}
        eyebrow="Module challenge"
        kicker={`Module ${moduleNumber}, marked`}
        art={<Sign track={moduleId} size={88} />}
      >
        <ProgressIndicator
          label={`Question ${questionIndex + 1} of ${attempt.questionIds.length}`}
          current={questionIndex + 1}
          total={attempt.questionIds.length}
        />
        <div className="spaced-top">
          <QuestionCard
            key={question.id}
            eyebrow={PATTERN_LABELS[question.pattern]}
            context={question.context}
            prompt={question.stem}
            options={question.options.map((o) => ({ text: o.text, feedback: o.feedback }))}
            correctIndex={question.correctIndex}
            shuffleSeed={`${question.id}:${moduleState.attemptCount}`}
            onContinue={({ correct }) => actions.answerQuestion(moduleId, question.id, correct)}
          />
        </div>
      </Card>
    );
  }

  if (moduleState.phase === "corrections" && moduleState.correctionQueue?.length) {
    const questionId = moduleState.correctionQueue[0];
    const question = moduleContent.quizBank.find((q) => q.id === questionId)!;
    const wrongExplanation = question.options[question.correctIndex].feedback;
    return (
      <Card
        headingLevel="h1"
        variant="correction"
        heading={moduleContent.title}
        eyebrow="Quick correction"
        kicker="A short detour"
        art={<Sign track={moduleId} size={88} />}
      >
        <p>Let's take another look at one idea before moving on.</p>
        <div className="spaced-top">
          <CorrectionCard
            key={question.id}
            prompt={question.correction.prompt}
            options={question.correction.options}
            correctIndex={question.correction.correctIndex}
            explanation={wrongExplanation}
            shuffleSeed={`${question.id}:correction:${moduleState.attemptCount}`}
            onCleared={() => actions.clearCorrection(moduleId, questionId)}
          />
        </div>
      </Card>
    );
  }

  if (moduleState.phase === "review") {
    const review = moduleContent.review;
    return (
      <Card
        headingLevel="h1"
        variant="teaching"
        eyebrow="60-second review"
        heading={review.heading}
        kicker={kicker}
        art={<ArtImage name={moduleId} decorative />}
        artWide
      >
        <BulletGroups groups={review.bulletGroups} />
        <ContextBlocks blocks={review.blocks} />
        {review.note && <p>{review.note}</p>}
        <div className="actions-row">
          <Button onClick={() => actions.startQuiz(moduleId)}>{review.continueLabel}</Button>
        </div>
      </Card>
    );
  }

  // cleared
  const nextId = MODULE_IDS[moduleNumber];
  const nextOpen = nextId && state.modules[nextId].status !== "locked";
  const finalOpen = !nextId && state.final.status !== "locked";
  return (
    <Milestone
      track={moduleId}
      eyebrow="Module complete"
      heading={`${moduleContent.title} Cleared`}
      kicker={`Stop ${moduleNumber} of 5 on your route`}
      message="Nice work. You've cleared this module."
    >
      {nextOpen && (
        <Button onClick={() => actions.goTo(nextId)}>
          Start Module {moduleNumber + 1}: {content.modules[nextId].title}
        </Button>
      )}
      {finalOpen && <Button onClick={() => actions.goTo("final")}>Go to the Final Challenge</Button>}
      <Button variant={nextOpen || finalOpen ? "secondary" : "primary"} onClick={() => actions.goTo("courseMap")}>
        Back to Course Map
      </Button>
    </Milestone>
  );
}
