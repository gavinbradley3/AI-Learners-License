import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ResetProgressControl } from "./ResetProgressControl";
import { LearnerPlate, Sign } from "./Signs";
import { accentStyle, type Track } from "../ui/theme";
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
}

const STATUS_WORD: Record<RouteStop["status"], string> = {
  cleared: "cleared",
  inProgress: "in progress",
  available: "open",
  locked: "locked",
};

export function AppShell({ children, route, viewKey, onReset }: AppShellProps) {
  const firstRender = useRef(true);

  // A new step starts at the top, and keyboard and screen-reader users land on its heading
  // instead of on a button that no longer exists.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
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
        <div className={styles.brand}>
          <LearnerPlate size={34} />
          <p className={styles.wordmark}>
            AI Learner <span>Licence</span>
          </p>
        </div>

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
                    <span className={styles.stopSign}>
                      <Sign track={stop.track} size={26} />
                      {stop.status === "cleared" && (
                        <span className={styles.stopTick} aria-hidden="true">
                          ✓
                        </span>
                      )}
                    </span>
                    <span className="visually-hidden">
                      {stop.title}: {STATUS_WORD[stop.status]}
                    </span>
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
          <ResetProgressControl onReset={onReset} />
        </div>
      </header>
      <main id="main-content" className={styles.main}>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
