import { useRef } from "react";
import { Button } from "../components/Button";
import { Sign } from "../components/Signs";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { MODULE_IDS } from "../types";
import type { MasteryProgressState } from "../types";
import { courseMap } from "../data/copy";
import { useCourse } from "../state/CourseContext";
import { useCourseActions } from "../state/useCourseActions";
import { accentStyle, type Track } from "../ui/theme";
import { art } from "../ui/art";
import { useMotion } from "../ui/motion";
import styles from "./CourseMapScreen.module.css";

function statusLabel(status: MasteryProgressState["status"]): string {
  switch (status) {
    case "cleared":
      return "Cleared";
    case "inProgress":
      return "In progress";
    case "available":
      return "Ready";
    default:
      return "Locked";
  }
}

const STATUS_ICON: Record<MasteryProgressState["status"], string> = {
  cleared: "✓",
  inProgress: "▸",
  available: "○",
  locked: "",
};

interface Stop {
  track: Track;
  number: string;
  title: string;
  meta: string;
  status: MasteryProgressState["status"];
}

export function CourseMapScreen() {
  const { state, content } = useCourse();
  const actions = useCourseActions();
  const routeRef = useRef<HTMLDivElement>(null);

  const clearedCount = MODULE_IDS.filter((id) => state.modules[id].status === "cleared").length;

  const stops: Stop[] = [
    ...MODULE_IDS.map((id, i) => ({
      track: id as Track,
      number: `Module ${i + 1}`,
      title: content.modules[id].title,
      meta: `${content.modules[id].goalSummary}, ${content.modules[id].targetTime}`,
      status: state.modules[id].status,
    })),
    {
      track: "final" as Track,
      number: "Road test",
      title: "AI Learner Licence Challenge",
      meta: "combine all concepts, 6–8 min",
      status: state.final.status,
    },
  ];

  const next = stops.find((s) => s.status === "inProgress") ?? stops.find((s) => s.status === "available");
  const doneStops = stops.filter((s) => s.status === "cleared").length;

  // How much of the route this browser tab has already watched being drawn. UI memory only
  // (sessionStorage, cleared with the tab): it never touches saved progress.
  const roadLength = (cleared: number) => Math.min(100, (cleared / stops.length) * 100 + 10);

  useMotion(
    ({ gsap }) => {
      const root = routeRef.current;
      if (!root) return;
      const seen = readSeen();
      writeSeen(doneStops);
      const done = root.querySelector(`.${styles.roadDone}`);
      const nextStop = root.querySelector(`.${styles.isNext}`);

      if (seen === null) {
        // First look this session: the road paints to your position and the stops deal in.
        gsap.from(done, { drawSVG: "0%", duration: 0.7, ease: "paint", delay: 0.05 });
        gsap.from(root.querySelectorAll(`.${styles.stop}`), {
          x: -10,
          opacity: 0,
          duration: 0.32,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "all",
        });
      } else if (doneStops > seen) {
        // Back from clearing a stop: paint only the new stretch, settle the new badge,
        // then bring the newly opened stop in. Everything else is already in place.
        const from = (roadLength(seen) / roadLength(doneStops)) * 100;
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(done, { drawSVG: `0% ${from}%` }, { drawSVG: "0% 100%", duration: 0.6, ease: "paint" }, 0.1);
        const clearedNow = root.querySelectorAll(`[data-status="cleared"] .${styles.status}`)[doneStops - 1];
        if (clearedNow) tl.from(clearedNow, { scale: 0.6, opacity: 0, duration: 0.36, clearProps: "all" }, 0.45);
        if (nextStop) tl.from(nextStop, { y: 10, opacity: 0, duration: 0.4, clearProps: "all" }, 0.6);
      }
      // Same progress as last look: no replay, the map is simply there.
    },
    [],
  );

  return (
    <div className={styles.map}>
      <header className={styles.intro}>
        <p className={styles.kicker}>Your route</p>
        <h1 className={styles.heading} tabIndex={-1} data-screen-heading>
          {courseMap.heading}
        </h1>
        <ProgressIndicator
          label={`${clearedCount} of ${MODULE_IDS.length} modules cleared`}
          current={clearedCount}
          total={MODULE_IDS.length}
        />
        {next ? (
          <div className={styles.nextCard} style={accentStyle(next.track)}>
            <p className={styles.nextLabel}>{next.status === "inProgress" ? "Pick up where you left off" : "Next stop"}</p>
            <p className={styles.nextTitle}>
              {next.number}: {next.title}
            </p>
            <Button onClick={() => actions.goTo(next.track)}>
              {next.status === "inProgress" ? "Continue" : "Start"} {next.track === "final" ? "the challenge" : next.number}
            </Button>
          </div>
        ) : (
          <div className={styles.nextCard}>
            <p className={styles.nextLabel}>Route complete</p>
            <p className={styles.nextTitle}>Every stop is cleared.</p>
            <Button onClick={() => actions.goTo("licence")}>View My Licence</Button>
          </div>
        )}
        <p className={styles.hint}>Modules open in order. Cleared ones stay open to revisit.</p>
      </header>

      <div className={styles.route} ref={routeRef} style={{ ["--done" as string]: doneStops }}>
        <svg className={styles.road} aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 20 100">
          <line x1="10" y1="0" x2="10" y2="100" className={styles.roadBase} />
          <line x1="10" y1="0" x2="10" y2={Math.min(100, (doneStops / stops.length) * 100 + 10)} className={styles.roadDone} />
        </svg>
        <ol className={styles.stops}>
          {stops.map((stop) => {
            const locked = stop.status === "locked";
            const isNext = next?.track === stop.track;
            return (
              <li key={stop.track} style={accentStyle(stop.track)}>
                <button
                  type="button"
                  data-status={stop.status}
                  className={[styles.stop, styles[stop.status], isNext ? styles.isNext : ""].join(" ")}
                  disabled={locked}
                  onClick={() => actions.goTo(stop.track)}
                >
                  <span className={styles.signWrap}>
                    <Sign track={stop.track} size={48} />
                  </span>
                  <img className={styles.thumb} src={art(stop.track).square} alt="" width={96} height={96} loading="lazy" decoding="async" />
                  <span className={styles.info}>
                    <span className={styles.number}>{stop.number}</span>
                    <span className={styles.title}>{stop.title}</span>
                    <span className={styles.meta}>{stop.meta}</span>
                  </span>
                  <span className={styles.status}>
                    {STATUS_ICON[stop.status] && <span aria-hidden="true">{STATUS_ICON[stop.status]}</span>}
                    {locked && (
                      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                        <rect x="4" y="9" width="12" height="8" rx="1.5" />
                        <path d="M7 9 V6.5 A3 3 0 0 1 13 6.5 V9" />
                      </svg>
                    )}
                    {statusLabel(stop.status)}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const SEEN_KEY = "aiLearnerLicence:mapSeen";

function readSeen(): number | null {
  try {
    const raw = window.sessionStorage.getItem(SEEN_KEY);
    return raw === null ? null : Number(raw);
  } catch {
    return null;
  }
}

function writeSeen(value: number) {
  try {
    window.sessionStorage.setItem(SEEN_KEY, String(value));
  } catch {
    // Private mode or blocked storage: the map just plays its short first-look reveal.
  }
}
