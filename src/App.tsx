import { AppShell } from "./components/AppShell";
import { CourseProvider } from "./state/CourseContext";
import { useCourse } from "./state/CourseContext";
import { useCourseActions } from "./state/useCourseActions";
import { courseContent } from "./data/courseContent";
import { MODULE_IDS } from "./types";
import type { AppScreen, ProgressState } from "./types";
import type { RouteStop } from "./components/AppShell";
import type { Track } from "./ui/theme";
import { offersCourseMap } from "./logic/navigation";

const PROGRESS_SCREENS: readonly AppScreen[] = ["courseMap", ...MODULE_IDS, "final"];

/** A string that changes whenever the visible step changes, so the shell can reset scroll and focus. */
function viewKeyFor(state: ProgressState): string {
  const track = (MODULE_IDS as readonly string[]).includes(state.screen)
    ? state.modules[state.screen as (typeof MODULE_IDS)[number]]
    : state.screen === "final"
      ? state.final
      : null;
  if (state.screen === "preCheck") return `preCheck:${state.preCheck.status}:${state.preCheck.answers.length}`;
  if (!track) return state.screen;
  return [
    state.screen,
    track.phase,
    track.contentScreenIndex,
    track.currentAttempt?.answers.length ?? "",
    track.correctionQueue?.[0] ?? "",
    track.attemptCount,
  ].join(":");
}
import { WelcomeScreen } from "./screens/WelcomeScreen";
import { PreCheckScreen } from "./screens/PreCheckScreen";
import { CourseMapScreen } from "./screens/CourseMapScreen";
import { ModuleRunnerScreen } from "./screens/ModuleRunnerScreen";
import { FinalChallengeScreen } from "./screens/FinalChallengeScreen";
import { LicenceScreen } from "./screens/LicenceScreen";
import { ExitSurveyScreen } from "./screens/ExitSurveyScreen";
import { PilotSummaryScreen } from "./screens/PilotSummaryScreen";

function CourseRoot() {
  const { state, content } = useCourse();
  const actions = useCourseActions();

  const clearedCount = MODULE_IDS.filter((id) => state.modules[id].status === "cleared").length;
  const showProgress = PROGRESS_SCREENS.includes(state.screen);
  const stops: RouteStop[] = [
    ...MODULE_IDS.map((id) => ({ track: id as Track, title: content.modules[id].title, status: state.modules[id].status })),
    { track: "final" as Track, title: "AI Learner Licence Challenge", status: state.final.status },
  ];
  const route = showProgress
    ? {
        label: `${clearedCount} of ${MODULE_IDS.length} modules cleared`,
        stops,
        current: state.screen === "courseMap" ? undefined : (state.screen as Track),
      }
    : undefined;

  return (
    <AppShell
      route={route}
      viewKey={viewKeyFor(state)}
      onReset={actions.reset}
      onHome={() => actions.goTo("welcome")}
      onCourseMap={offersCourseMap(state) ? () => actions.goTo("courseMap") : undefined}
      onStop={(track) => actions.goTo(track)}
    >
      <Screen screen={state.screen} />
    </AppShell>
  );
}

function Screen({ screen }: { screen: ReturnType<typeof useCourse>["state"]["screen"] }) {
  switch (screen) {
    case "welcome":
      return <WelcomeScreen />;
    case "preCheck":
      return <PreCheckScreen />;
    case "courseMap":
      return <CourseMapScreen />;
    case "module1":
    case "module2":
    case "module3":
    case "module4":
      return <ModuleRunnerScreen moduleId={screen} />;
    case "final":
      return <FinalChallengeScreen />;
    case "licence":
      return <LicenceScreen />;
    case "exitSurvey":
      return <ExitSurveyScreen />;
    case "pilotSummary":
      return <PilotSummaryScreen />;
    default:
      return <WelcomeScreen />;
  }
}

export function App() {
  return (
    <CourseProvider content={courseContent}>
      <CourseRoot />
    </CourseProvider>
  );
}
