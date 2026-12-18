import type { PreCheckQuestion } from "../types";

export const preCheckQuestions: readonly PreCheckQuestion[] = [
  {
    id: "PRE-1",
    stem: "Your teacher allows AI for homework help but says you must solve the math questions yourself. Which fits best?",
    options: [
      "Ask AI to solve one question so you can copy its steps",
      "Ask AI for one hint about your next step when you're stuck",
      "Ask AI to solve the hardest one, then do the rest yourself",
      "Have AI solve them, then rewrite the steps in your own words",
    ],
    correctIndex: 1,
    concept: "support_vs_replacement",
  },
  {
    id: "PRE-2",
    stem: "AI gives you an exact historical fact for a presentation. What should you do?",
    options: [
      "Use it, since AI gave the same fact when you asked again",
      "Use it if AI says it is confident the fact is correct",
      "Reword it so your slide doesn't copy AI's wording",
      "Confirm it in a reliable source before you use it",
    ],
    correctIndex: 3,
    concept: "verification",
  },
  {
    id: "PRE-3",
    stem: "Your teacher says AI may be used for brainstorming on this assignment. What does that allow?",
    options: [
      "AI may help you brainstorm, but that's all this permission covers",
      "AI may help with any part, since AI is allowed on this assignment",
      "AI may help you brainstorm and write a draft, if you check it",
      "AI may help you brainstorm on this and future assignments",
    ],
    correctIndex: 0,
    concept: "permission_context",
  },
  {
    id: "PRE-4",
    stem: "Which is the safest thing to type into an AI tool?",
    options: [
      "Your friend's private message, with their name taken out",
      "Your school login, so AI can open your assignment",
      "A general question with no private or identifying details",
      "A class group photo, so AI can suggest a caption",
    ],
    correctIndex: 2,
    concept: "privacy",
  },
  {
    id: "PRE-5",
    stem: "You wrote your own paragraph. AI feedback is allowed, but the writing must stay yours. Which request fits?",
    options: [
      "“Rewrite my paragraph so it sounds clearer.”",
      "“Tell me one place where my explanation is unclear.”",
      "“Write a stronger conclusion I can compare with mine.”",
      "“Fix the unclear parts so I can see what you changed.”",
    ],
    correctIndex: 1,
    concept: "feedback_vs_rewriting",
  },
];
