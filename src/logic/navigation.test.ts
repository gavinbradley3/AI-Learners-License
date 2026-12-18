import { describe, expect, it } from "vitest";
import { createInitialProgressState } from "../state/initialState";
import { hasStarted, offersCourseMap, resumeTarget } from "./navigation";
import type { ProgressState } from "../types";

function withModule(state: ProgressState, id: "module1" | "module2", patch: Partial<ProgressState["modules"]["module1"]>) {
  return { ...state, modules: { ...state.modules, [id]: { ...state.modules[id], ...patch } } };
}

describe("navigation helpers", () => {
  it("treats a fresh state as not started and offers no course-map link", () => {
    const state = createInitialProgressState();
    expect(hasStarted(state)).toBe(false);
    expect(offersCourseMap(state)).toBe(false);
    expect(resumeTarget(state)).toBe("courseMap");
  });

  it("counts a skipped pre-check as started", () => {
    const state = { ...createInitialProgressState(), preCheck: { status: "skipped" as const, answers: [], score: null } };
    expect(hasStarted(state)).toBe(true);
  });

  it("resumes the module that is in progress, without unlocking anything", () => {
    let state = createInitialProgressState();
    state = withModule(state, "module1", { status: "cleared" });
    state = withModule(state, "module2", { status: "inProgress", contentScreenIndex: 3 });
    expect(resumeTarget(state)).toBe("module2");
    expect(state.modules.module3.status).toBe("locked");
  });

  it("prefers an in-progress final challenge", () => {
    const base = createInitialProgressState();
    const state = { ...base, final: { ...base.final, status: "inProgress" as const } };
    expect(resumeTarget(state)).toBe("final");
  });

  it("hides the course-map link where it would duplicate the page or interrupt the pre-check", () => {
    const started = { ...createInitialProgressState(), preCheck: { status: "skipped" as const, answers: [], score: null } };
    expect(offersCourseMap({ ...started, screen: "courseMap" })).toBe(false);
    expect(offersCourseMap({ ...started, screen: "preCheck" })).toBe(false);
    expect(offersCourseMap({ ...started, screen: "module1" })).toBe(true);
    expect(offersCourseMap({ ...started, screen: "welcome" })).toBe(false);
    expect(offersCourseMap({ ...started, screen: "licence" })).toBe(true);
  });
});
