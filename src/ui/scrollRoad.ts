import { useEffect, useState, type RefObject } from "react";
import { motionAllowed } from "./motion";

/*
 * The welcome page's one scroll moment (pattern: Scrolltide "drawn path", without a pin
 * or a smoothing library). On a narrow screen the route runs down the page, the same way
 * the student's thumb moves, so the scrollbar drives it: the yellow centre line is painted
 * down the road and each stop's sign stands up as the paint reaches it. Scroll back up and
 * it rewinds. Nothing here hides text: titles and times stay readable at every position.
 *
 * Wide screens keep the timed reveal (their road runs sideways, against the scroll), and
 * reduced motion keeps the finished, static route. The loop only runs while the route is
 * on screen and only writes when the scroll position actually moved.
 */

export const ROUTE_SCROLL_QUERY = "(max-width: 900px)";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const range = (v: number, a: number, b: number) => (b <= a ? 1 : clamp((v - a) / (b - a)));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/** Where the paint is, 0–1, for a route of the given box. Exported for tests. */
export function routeProgress(top: number, height: number, vh: number, scrollY: number, maxScroll: number): number {
  // Painting starts as the top of the road passes 72% of the screen, where the eye
  // already is, and finishes as the bottom of the road passes 60%, or when the page can
  // scroll no further.
  const startY = scrollY + top - vh * 0.72;
  const endY = Math.min(scrollY + top + height - vh * 0.6, maxScroll);
  if (endY <= startY) return 1;
  return range(scrollY, startY, endY);
}

/** How far a stop's sign has stood up (0 flat, 1 upright) once the paint is at `p`. */
export function signRise(p: number, index: number, count: number): number {
  const at = count <= 1 ? 0 : index / (count - 1);
  // Each sign rises over a short stretch that ends as the paint reaches it.
  return easeOutCubic(range(p, at - 0.22, at));
}

/** True when the route should be scroll-driven on this screen right now. */
export function useScrollRoute(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!motionAllowed() || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(ROUTE_SCROLL_QUERY);
    const sync = () => setOn(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);
  return on;
}

/**
 * Drive the route inside `ref`: `paintSel` is the centre line (revealed down the road) and each
 * `signSel` element stands up in turn. Styles are written straight to the
 * elements; React never re-renders while scrolling.
 */
export function useScrollRoad(ref: RefObject<HTMLElement>, active: boolean, paintSel: string, signSel: string) {
  useEffect(() => {
    const root = ref.current;
    if (!active || !root) return;
    const paint = root.querySelector<HTMLElement>(paintSel);
    const signs = Array.from(root.querySelectorAll<HTMLElement>(signSel));
    let frame = 0;
    let last = -1;
    let visible = true;

    const render = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const maxScroll = document.documentElement.scrollHeight - vh;
      const p = routeProgress(rect.top, rect.height, vh, window.scrollY, maxScroll);
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      // Clip rather than scale, so the dashes keep their length while the line grows.
      if (paint) paint.style.clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(2)}% 0)`;
      signs.forEach((sign, i) => {
        const k = signRise(p, i, signs.length);
        sign.style.transform = `perspective(240px) rotateX(${((1 - k) * 72).toFixed(2)}deg)`;
      });
    };
    const request = () => {
      if (!visible || frame) return;
      frame = requestAnimationFrame(render);
    };

    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            visible = entries.some((e) => e.isIntersecting);
            // Render once on the way in and once on the way out, so a fast fling past the
            // route still leaves it in the right state.
            if (!frame) frame = requestAnimationFrame(render);
          });
    io?.observe(root);
    render();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (paint) paint.style.clipPath = "";
      signs.forEach((s) => (s.style.transform = ""));
    };
  }, [ref, active, paintSel, signSel]);
}
