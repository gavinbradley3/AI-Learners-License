import { useEffect, useRef, useState } from "react";
import { motionAllowed } from "./motion";

export type RevealState = "static" | "armed" | "shown";

/**
 * Reveal-on-arrival for a section further down a page. The element renders visible by
 * default ("static"); only when motion is allowed and IntersectionObserver exists is it
 * "armed" (start pose), then "shown" once a fifth of it is on screen. If anything here
 * fails, the content simply stays visible. A section reveals once and never replays.
 */
export function useReveal<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed() || typeof IntersectionObserver === "undefined") return;
    setState("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, state] as const;
}
