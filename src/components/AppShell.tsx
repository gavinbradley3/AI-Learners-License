import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ResetProgressControl } from "./ResetProgressControl";
import { LearnerPlate, Sign } from "./Signs";
import { accentStyle, type Track } from "../ui/theme";
import { takeDirection } from "../ui/direction";
import styles from "./AppShell.module.css";

export interface RouteStop {
  track: Track;
  title: string;
  status: "locked" | "available" | "inProgress" | "cleared";
}

export interface AppShellProps {
  children: ReactNode;
  /** Shown on course screens: the five stops and where the student is. */
  route?: { label: string; stops: readonly RouteStop[]; current?: Track };
  /** Changes whenever the visible step changes; drives scroll and focus reset. */
  viewKey?: string;
  onReset: () => void;
  /** Returns to the welcome screen. Never touches progress. */
  onHome: () => void;
  /** Present when the course map is a useful destination from the current screen. */
  onCourseMap?: () => void;
  /** Jumps to an unlocked stop on the route. */
  onStop?: (track: Track) => void;
}

const STATUS_WORD: Record<RouteStop["status"], string> = {
  cleared: "cleared",
  inProgress: "in progress",
  available: "open",
  locked: "locked",
};

export function AppShell({ children, route, viewKey, onReset, onHome, onCourseMap, onStop }: AppShellProps) {
  const firstRender = useRef(true);
  const contentRef = useRef<HTMLDivElement>(null);

  // A new step starts at the top, and keyboard and screen-reader users land on its heading
  // instead of on a button that no longer exists.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // The incoming step enters from the side the student is travelling towards.
    contentRef.current?.setAttribute("data-dir", takeDirection());
    window.scrollTo({ top: 0 });
    const heading = document.querySelector<HTMLElement>("main [data-screen-heading]");
    heading?.focus({ preventScroll: true });
  }, [viewKey]);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="visually-hidden skip-link">
        Skip to main content
      </a>
      <header className={styles.header}>
        <button type="button" className={styles.brand} onClick={onHome} aria-label="AI Learner Licence, home">
          <LearnerPlate size={34} />
          <span className={styles.wordmark} aria-hidden="true">
            AI Learner <span>Licence</span>
          </span>
        </button>

        {route && (
          <nav className={styles.route} aria-label={route.label}>
            <ol>
              {route.stops.map((stop) => {
                const isCurrent = stop.track === route.current;
                return (
                  <li
                    key={stop.track}
                    className={[
                      styles.stop,
                      styles[`stop_${stop.status}`],
                      isCurrent ? styles.stopCurrent : "",
                    ].join(" ")}
                    style={accentStyle(stop.track)}
                    aria-current={isCurrent ? "step" : undefined}
                  >
                    {stop.status !== "locked" && onStop && !isCurrent ? (
                      <button type="button" className={styles.stopButton} onClick={() => onStop(stop.track)}>
                        <StopSign stop={stop} />
                        <span className="visually-hidden">
                          Go to {stop.title}: {STATUS_WORD[stop.status]}
                        </span>
                      </button>
                    ) : (
                      <>
                        <StopSign stop={stop} />
                        <span className="visually-hidden">
                          {stop.title}: {STATUS_WORD[stop.status]}
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className={styles.routeLabel} aria-hidden="true">
              {route.label}
            </p>
          </nav>
        )}

        <div className={styles.controls}>
          {onCourseMap && (
            <button type="button" className={styles.mapLink} onClick={onCourseMap}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M3 4.5 7.5 3l5 1.5L17 3v12.5L12.5 17l-5-1.5L3 17Z M7.5 3v12.5 M12.5 4.5V17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              <span>Course map</span>
            </button>
          )}
          <ResetProgressControl onReset={onReset} />
        </div>
      </header>
      <main id="main-content" className={styles.main}>
        <div className={styles.content} ref={contentRef}>
          {children}
        </div>
      </main>
    </div>
  );
}

function StopSign({ stop }: { stop: RouteStop }) {
  return (
    <span className={styles.stopSign}>
      <Sign track={stop.track} size={26} />
      {stop.status === "cleared" && (
        <span className={styles.stopTick} aria-hidden="true">
          ✓
        </span>
      )}
    </span>
  );
}
