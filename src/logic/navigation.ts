import { MODULE_IDS } from "../types";
import type { AppScreen, ProgressState } from "../types";

/**
 * True once a student has done anything at all: taken or skipped the pre-check, or opened a
 * module. Drives the returning-student welcome and whether the Course Map link is offered.
 */
export function hasStarted(state: ProgressState): boolean {
  if (state.preCheck.status !== "notStarted") return true;
  if (state.final.status !== "locked" || state.licenceEarned) return true;
  return MODULE_IDS.some((id) => {
    const m = state.modules[id];
    return m.status === "inProgress" || m.status === "cleared" || m.contentScreenIndex > 0;
  });
}

/**
 * Where "Continue learning" should take a returning student: the stop they were partway
 * through, otherwise the course map (which already highlights the next open stop).
 * Unlock rules are untouched; this only ever returns a stop that is already open.
 */
export function resumeTarget(state: ProgressState): AppScreen {
  if (state.final.status === "inProgress") return "final";
  const inProgress = MODULE_IDS.find((id) => state.modules[id].status === "inProgress");
  return inProgress ?? "courseMap";
}

/** Screens where a header link back to the course map makes sense. */
export function offersCourseMap(state: ProgressState): boolean {
  if (!hasStarted(state)) return false;
  // Welcome has its own Continue and Course Map buttons; repeating them in the header is noise.
  return state.screen !== "courseMap" && state.screen !== "preCheck" && state.screen !== "welcome";
}
