import { useLayoutEffect, type DependencyList } from "react";

/*
 * GSAP is an enhancement layer for the course's few milestone moments: the welcome
 * headline, the route drawing itself on the course map, a module stamp, and the licence
 * reveal. It is loaded after first paint, never blocks interaction, and is skipped
 * entirely when the student prefers reduced motion. Everything is visible and usable
 * without it; animations only ever play "from" a start state to the rendered layout.
 */

type Gsap = typeof import("gsap").gsap;
type SplitTextCtor = typeof import("gsap/SplitText").SplitText;

export interface MotionKit {
  gsap: Gsap;
  SplitText: SplitTextCtor;
}

let kit: MotionKit | null = null;
let loading: Promise<MotionKit | null> | null = null;

export function motionAllowed(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  if (navigator.userAgent.includes("jsdom")) return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function preloadMotion(): Promise<MotionKit | null> {
  if (!motionAllowed()) return Promise.resolve(null);
  if (kit) return Promise.resolve(kit);
  loading ??= Promise.all([
    import("gsap"),
    import("gsap/SplitText"),
    import("gsap/DrawSVGPlugin"),
    import("gsap/CustomEase"),
  ])
    .then(([{ gsap }, { SplitText }, { DrawSVGPlugin }, { CustomEase }]) => {
      gsap.registerPlugin(SplitText, DrawSVGPlugin, CustomEase);
      // A stamp lands hard and settles: fast drop, a slight press, no bounce-back.
      CustomEase.create("stampLand", "M0,0 C0.5,0 0.62,1.08 0.78,1.02 0.88,0.99 0.94,1 1,1");
      // Road paint: the brush starts quickly and slows as it reaches the end of the stroke.
      CustomEase.create("paint", "M0,0 C0.25,0.6 0.45,0.95 1,1");
      kit = { gsap, SplitText };
      return kit;
    })
    .catch(() => null);
  return loading;
}

/**
 * Run a GSAP effect against the rendered DOM, scoped and reverted on unmount. If the kit is
 * not loaded yet the effect is skipped rather than delayed, so nothing visible ever jumps.
 */
export function useMotion(effect: (k: MotionKit) => void, deps: DependencyList) {
  useLayoutEffect(() => {
    if (!kit || !motionAllowed()) return;
    const ctx = kit.gsap.context(() => effect(kit!));
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
