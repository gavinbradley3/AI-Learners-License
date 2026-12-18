/**
 * Which way the last navigation went, read once by the shell when the view changes so the
 * incoming step can enter from the matching side. Purely visual: it never touches state.
 */
let pending: "forward" | "back" = "forward";

export function markBack() {
  pending = "back";
}

export function takeDirection(): "forward" | "back" {
  const dir = pending;
  pending = "forward";
  return dir;
}
