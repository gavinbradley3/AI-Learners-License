import type { Track } from "./theme";

/*
 * Course illustrations, generated with fal.ai (Ideogram V3, "DESIGN" style, fixed palette)
 * and art-directed as one series: "the desk is the road". Each image draws the idea of
 * its module; none contains text, so every word on screen stays live and translatable.
 */
const files = import.meta.glob<string>("../assets/art/*.webp", { eager: true, import: "default" });

function url(name: string): string {
  const u = files[`../assets/art/${name}.webp`];
  if (!u) throw new Error(`Missing art: ${name}`);
  return u;
}

export type ArtKey = Track | "hero" | "struggle" | "privacy";

export interface ArtSource {
  src: string;
  srcSet: string;
  square: string;
  width: number;
  height: number;
  alt: string;
}

const ALT: Record<ArtKey, string> = {
  hero: "A student writes in a notebook at the front of a desk while a laptop waits further up a road painted across it.",
  module1:
    "A road line divides a desk. On one side a student writes in a notebook; on the other side a laptop waits.",
  module2:
    "A student draws the next move on a coach's play diagram while a laptop beside it offers one suggestion.",
  module3:
    "A student checks a printed page with a magnifying glass, next to a laptop's confident answer and a stack of library books.",
  module4: "A barrier gate across a desk road, between an assignment checklist and a phone showing a padlock.",
  final: "A course of traffic cones laid out on a desk, leading to a finish line.",
  struggle:
    "A small red car takes a tight bend in a road painted across a desk, between a stack of textbooks and a laptop, on its way to a flag.",
  privacy:
    "A striped barrier blocks a road leading into a laptop. A hand pulls back a blank name tag and a set of house keys before they reach it.",
};

export function art(key: ArtKey): ArtSource {
  return {
    src: url(`${key}-1200`),
    srcSet: `${url(`${key}-640`)} 640w, ${url(`${key}-1200`)} 1200w`,
    square: url(`${key}-sq`),
    width: 1200,
    height: 800,
    alt: ALT[key],
  };
}
