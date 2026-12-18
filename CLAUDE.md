# CLAUDE.md — AI Learner Licence

## Project purpose

This repository contains **AI Learner Licence**, a short Grade 7–8 classroom pilot that teaches students to make smart decisions about using generative AI for learning.

The site teaches AI literacy; it does **not** need to call an AI API.

## Non-negotiables

- Audience is 12–14 years old.
- Target completion time is 25–35 minutes.
- Teach judgment through realistic scenarios.
- Never imply AI is always allowed.
- Never imply AI is always cheating.
- Teacher instructions and assignment purpose matter.
- AI should support learning rather than replace assessed thinking.
- Verification, privacy, and student responsibility are core concepts.
- The final licence is a classroom learning credential, not official school/district certification.
- No student accounts or backend in v1.
- No collection of names, emails, student IDs, or device identifiers.
- No external AI API.
- Progress is local-only.
- **One deliberate exception to "local-only":** the exit survey may post to a teacher-configured
  endpoint (`VITE_SURVEY_ENDPOINT`), and only the exit survey. It is off unless that variable is
  set, in which case a single POST carries an allowlist of: a random session id, an optional class
  label, the pre-check score, the final score, the four survey answers, the one optional comment,
  and a timestamp. Never a name, email, student id, school account, IP address collected by this
  code, device fingerprint, or per-question answer history. Do not widen that list, do not route
  learning progress through it, and do not remove it as a "fix" — see `src/services/surveySubmission.ts`
  and the README section "Collecting exit-survey results".
- No timers, XP, coins, leaderboards, mascots, or childish gamification.
- Do not silently rewrite authored assessment content or change correct answers.

## Stack

Preferred:
- React
- TypeScript
- Vite
- ordinary CSS
- minimal dependencies

The site must be statically deployable.

## Architecture

Keep course content separate from components.

Keep:
- content/data
- quiz/mastery logic
- persistence
- UI components

as distinct concerns.

Do not embed the large question banks across page components.

## Commands

Keep these accurate as the project evolves:

- install: `npm install`
- dev: `npm run dev`
- build: `npm run build`
- test: `npm test`
- typecheck: add/use a project script if available

Update this section if command names change.

## Testing

Changes to quiz selection, mastery, correction logic, or persistence require automated tests.

Before declaring work complete:
1. run relevant tests
2. run TypeScript checks
3. run production build
4. fix failures rather than hiding them

Never hardcode a quiz set merely to make tests pass.

## Accessibility

Required:
- keyboard access
- visible focus
- semantic headings/controls
- colour is never the only feedback signal
- reduced-motion support
- no timers
- usable at 200% zoom
- Chromebook and 360px layouts

## Content

`BUILD_SPEC.md` is the source of truth for student-facing educational content and behaviour.

If implementation details conflict with `BUILD_SPEC.md`, follow `BUILD_SPEC.md` unless the user explicitly changes the requirement.

If you identify a real content ambiguity, do not invent a school policy. Preserve the content and flag the issue to the user.

## Scope discipline

Do not add:
- login
- backend
- database
- cloud analytics (the exit-survey endpoint above is the one authorised outbound path, and it is
  not analytics: it fires once, on an explicit Finish, with the fields listed there and no others)
- teacher dashboard
- chatbot
- AI API calls
- LMS integration
- social sharing
- official district/school claims

unless explicitly requested later.

## Design toolkit (check before any visual or motion work)

The approved road-sign/licence identity (tokens in `src/styles/tokens.css`, fal.ai art in
`src/assets/art/`) outranks every skill below. Use a skill only for choices still open, and read
its own `SKILL.md` rather than relying on this summary. Skills are installed as Claude plugins;
invoke by name with the Skill tool.

| Skill (invoke as) | What it gives | Consult when |
|---|---|---|
| `impeccable:impeccable` | UI critique, polish, accessibility and layout audits | any screen redesign or polish pass |
| `design-motion-principles:design-motion-principles` | motion audit (Kowalski / Krehel / Tompkins); for this course weight Krehel, then Tompkins | reviewing or adding animation |
| `scrolltide-ai-studio:scrolltide-ai-studio` | scroll-moment patterns (`patterns/engine.md`, `drawn.md`, `reveals.md`), `checks.md`, and `scripts/scrollshot.mjs` for checkpoint screenshots on desktop and phone | anything the scroll drives; run `scrollshot.mjs` (with `--reduced`) after layout or motion changes. Its house style (Inter, pills, 28px cards) and Lenis do NOT apply here |
| `antialgorithm:antialgorithm` | a check against the first, average pick; `visuals.md` for images and interfaces; `scripts/moves.py` logs moves so they don't repeat | new visual ideas, new art prompts, new creative copy that BUILD_SPEC.md leaves open; never for authored lesson or assessment text |
| `visualize:visualize` | self-contained single-file HTML visualisations from a mandatory skeleton (Inter, light/dark theme classes, utility menu); chart, diagram and map libraries (Chart.js, Mermaid, D3, Leaflet) are optional, added only when a file needs them | standalone teacher-facing one-pagers; the skeleton's type and theming conflict with the in-app design |
| `sprite-stacking:sprite-stacking` | fake-3D rotatable pixel-art objects (sprite stacks and turntables) for web canvas or game engines | not suited to the course's current flat screen-print direction; revisit only if that direction changes |
| Claude Shorts Skills collection ([fahniazz/claude-shorts-skills](https://github.com/fahniazz/claude-shorts-skills)): `cartoon-3d-short:cartoon-3d-short`, `captions:captions` | `cartoon-3d-short`: ~55–70 s vertical cartoon story shorts (three.js in Remotion). `captions`: word-synced green-screen caption clips for a short | any future animated-video work; the course itself has no video in v1, so don't add any by default |

Existing toolkit: GSAP via `src/ui/motion.ts` (loaded after first paint, skipped under reduced
motion), fal.ai for every generated image (log prompts in `src/assets/art/MANIFEST.md`), inline SVG
for signs, icons and diagrams. 21st.dev and frontend-design are referenced by the project owner but
are not installed in every session; check `ListSkills` before relying on them.

## Git

Do not force-push or rewrite published history.

Make clear, meaningful commits when the user asks you to commit.

Never commit secrets or `.env` files containing credentials.
