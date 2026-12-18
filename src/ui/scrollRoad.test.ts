import { describe, expect, it } from "vitest";
import { routeProgress, signRise } from "./scrollRoad";

describe("routeProgress", () => {
  const vh = 800;
  it("is 0 before the road reaches the reading line and 1 once it has passed", () => {
    // road starts 1000px down the page, 400px tall, page can scroll 2000px
    expect(routeProgress(1000, 400, vh, 0, 2000)).toBe(0);
    expect(routeProgress(1000 - 2000, 400, vh, 2000, 2000)).toBe(1);
  });

  it("moves steadily in between", () => {
    const at = (y: number) => routeProgress(1000 - y, 400, vh, y, 2000);
    expect(at(600)).toBeGreaterThan(0);
    expect(at(700)).toBeGreaterThan(at(600));
    expect(at(700)).toBeLessThan(1);
  });

  it("finishes at the bottom of a page too short to scroll the whole road past", () => {
    expect(routeProgress(700 - 300, 400, vh, 300, 300)).toBe(1);
  });

  it("is complete when the page cannot scroll at all", () => {
    expect(routeProgress(500, 200, vh, 0, 0)).toBe(1);
  });
});

describe("signRise", () => {
  it("stands each sign by the time the paint reaches it, in order", () => {
    expect(signRise(0, 0, 5)).toBe(1);
    expect(signRise(0, 4, 5)).toBe(0);
    expect(signRise(0.5, 2, 5)).toBe(1);
    expect(signRise(0.5, 3, 5)).toBeLessThan(1);
    expect(signRise(1, 4, 5)).toBe(1);
  });
});
