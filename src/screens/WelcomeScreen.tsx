import { Button } from "../components/Button";
import { ArtImage } from "../components/ArtImage";
import { Sign } from "../components/Signs";
import { welcome } from "../data/copy";
import { MODULE_IDS } from "../types";
import { useCourse } from "../state/CourseContext";
import { useCourseActions } from "../state/useCourseActions";
import { accentStyle } from "../ui/theme";
import { hasStarted, resumeTarget } from "../logic/navigation";
import { useReveal } from "../ui/reveal";
import { useScrollRoad, useScrollRoute } from "../ui/scrollRoad";
import styles from "./WelcomeScreen.module.css";

export function WelcomeScreen() {
  const { state, content } = useCourse();
  const actions = useCourseActions();
  const words = welcome.heading.split(" ");
  const returning = hasStarted(state);
  const [routeRef, routeReveal] = useReveal<HTMLOListElement>(0.35);
  const scrollRoute = useScrollRoute();
  useScrollRoad(routeRef, scrollRoute, `.${styles.roadPaint}`, `.${styles.stopSign}`);
  const target = resumeTarget(state);
  const continueLabel =
    target === "courseMap"
      ? "Continue learning"
      : target === "final"
        ? "Continue the Final Challenge"
        : `Continue Module ${MODULE_IDS.indexOf(target as (typeof MODULE_IDS)[number]) + 1}`;

  return (
    <div className={styles.welcome}>
      <section className={styles.hero} aria-labelledby="welcome-heading">
        <div className={styles.heroText}>
          <p className={styles.tag}>
            <span className={styles.tagPlate}>L</span>
            Classroom course, {welcome.timeNote.replace(/^About /, "about ").replace(/\.$/, "")}
          </p>
          <h1 id="welcome-heading" className={styles.title} tabIndex={-1} data-screen-heading aria-label={welcome.heading}>
            {words.map((w, i) => (
              <span key={i} className={styles.word} aria-hidden="true">
                <span style={{ ["--i" as string]: i }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className={styles.lede}>{welcome.subtitle}</p>
          {returning ? (
            <>
              <p className={styles.prompt}>Welcome back. Your progress is saved on this device.</p>
              <div className="actions-row">
                <Button onClick={() => actions.goTo(target)}>{continueLabel}</Button>
                {state.licenceEarned ? (
                  <Button variant="secondary" onClick={() => actions.goTo("licence")}>
                    View My Licence
                  </Button>
                ) : (
                  target !== "courseMap" && (
                    <Button variant="secondary" onClick={() => actions.goTo("courseMap")}>
                      Course Map
                    </Button>
                  )
                )}
              </div>
            </>
          ) : (
            <>
              <p className={styles.prompt}>{welcome.preCheckPrompt}</p>
              <div className="actions-row">
                <Button onClick={() => actions.goTo("preCheck")}>{welcome.takePreCheckLabel}</Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    actions.skipPreCheck();
                    actions.goTo("courseMap");
                  }}
                >
                  {welcome.skipPreCheckLabel}
                </Button>
              </div>
            </>
          )}
          {!returning && <p className={styles.fine}>No account, no sign-in. Your progress saves on this device.</p>}
        </div>
        <div className={styles.heroArt}>
          <div className={styles.heroDrift}>
            <ArtImage name="hero" priority sizes="(min-width: 900px) 34rem, 100vw" />
          </div>
        </div>
      </section>

      <section className={styles.routePreview} aria-labelledby="route-heading">
        <h2 id="route-heading" className={styles.routeHeading}>
          Five stops to your licence
        </h2>
        <ol className={styles.stops} ref={routeRef} data-reveal={scrollRoute ? "scroll" : routeReveal}>
          {/* The road between the signs: horizontal on wide screens, vertical on narrow ones. */}
          <li className={styles.road} aria-hidden="true">
            <span className={styles.roadBar}>
              <span className={styles.roadPaint} />
            </span>
          </li>
          {MODULE_IDS.map((id, i) => (
            <li key={id} style={{ ...accentStyle(id), ["--i" as string]: i }}>
              <span className={styles.stopSign}>
                <Sign track={id} size={52} />
              </span>
              <span className={styles.stopNum}>Module {i + 1}</span>
              <span className={styles.stopTitle}>{content.modules[id].title}</span>
              <span className={styles.stopMeta}>{content.modules[id].targetTime}</span>
            </li>
          ))}
          <li style={{ ...accentStyle("final"), ["--i" as string]: 4 }}>
            <span className={styles.stopSign}>
              <Sign track="final" size={52} />
            </span>
            <span className={styles.stopNum}>Road test</span>
            <span className={styles.stopTitle}>Final Challenge</span>
            <span className={styles.stopMeta}>6–8 min</span>
          </li>
        </ol>
      </section>
    </div>
  );
}
