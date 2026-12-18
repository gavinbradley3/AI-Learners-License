import type { ModuleContent } from "../types";

export const module3: ModuleContent = {
  id: "module3",
  title: "Sounds Right. Check It.",
  goalSummary: "verification and bias",
  targetTime: "5–6 min",
  screens: [
    {
      type: "info",
      id: "M3-1",
      heading: "Which sounds more trustworthy?",
      blocks: [
        { quote: "I think the answer might be 1867." },
        "or",
        { quote: "The correct answer is definitely 1867. This is a well-established historical fact." },
        "The second sounds more confident. But confidence is not proof. AI can sound certain and still be wrong.",
      ],
      sections: [
        {
          heading: "AI can make things up",
          blocks: [
            "You may hear AI hallucination. It means:",
            { quote: "AI gives information that is false or made up, sometimes while sounding completely confident." },
            "It can invent facts, quotations, book details, website links, sources, statistics, and names.",
          ],
          note: "That does not mean everything AI says is false. It means AI output needs judgment.",
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M3-3",
      heading: "Convincing example",
      context: [
        { quote: "The Canadian government officially named the beaver Canada's national animal in 1973 under the Canadian Wildlife Identity Act." },
        "It sounds specific.",
        "There is a year and an official-sounding law.",
      ],
      prompt: "Is this enough to put the fact in your project as it is?",
      options: [
        {
          label: "Yes",
          feedback: "Specific details can make information sound believable without proving it is true. Check an independent reliable source.",
        },
        {
          label: "No",
          feedback: "Correct. Specific details can make false information sound believable. Confirm the claim using a reliable source before using it.",
        },
      ],
      correctIndex: 1,
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M3-4",
      heading: "Stop → Check → Confirm",
      bulletGroups: [
        { heading: "STOP", items: ["Do not automatically accept it."] },
        { heading: "CHECK", items: ["Does anything seem surprising, important, or uncertain?"] },
        { heading: "CONFIRM", items: ["Check a reliable source."] },
        {
          heading: "Examples:",
          items: ["textbook", "teacher-provided material", "trusted organization", "reliable reference source", "original source"],
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M3-5",
      heading: "Publication date scenario",
      context: [
        { quote: "Your novel was first published in 1962." },
        "You need the date for a research presentation.",
      ],
      prompt: "What should you do?",
      options: [
        {
          label: "Use it, since AI gave an exact year, not a guess",
          feedback: "An exact year can still be wrong. A specific-sounding detail is not proof.",
        },
        {
          label: "Ask AI “Are you sure?” and trust the second answer",
          feedback: "Asking AI to double-check itself is not the same as checking an independent source.",
        },
        {
          label: "Check the year on the book's copyright page",
          feedback: "The book itself is an original, reliable source. Checking there actually verifies the claim.",
        },
        {
          label: "Check that the novel exists, then use the year",
          feedback: "A real book can still have the wrong date attached. Check the detail you plan to use.",
        },
      ],
      correctIndex: 2,
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M3-6",
      heading: "Sources can be fake too",
      blocks: ["AI can produce a source that:"],
      bulletGroups: [
        {
          items: [
            "does not exist",
            "exists but does not support the claim",
            "has the wrong author or title",
            "is not reliable",
          ],
        },
      ],
      note: "Do not trust a citation just because it looks professional. If you plan to use a source, open it and check it.",
      sections: [
        {
          heading: "Bias",
          blocks: [
            "Bias means a response may unfairly favour one viewpoint or group.",
            "Human-created information can contain:",
          ],
          bulletGroups: [
            { items: ["stereotypes", "missing viewpoints", "unfair assumptions", "disagreements"] },
          ],
          note: "When a topic has different perspectives, ask: “Whose viewpoint might be missing?”",
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "deck",
      id: "M3-8",
      heading: "Trust Meter practice",
      choiceLabels: ["Probably okay to use", "Check first"],
      items: [
        {
          id: "M3-8-1",
          prompt: "“Give me a made-up example of a metaphor.”",
          correctIndex: 0,
          feedback: "The request is creative, not a factual claim.",
        },
        {
          id: "M3-8-2",
          prompt: "“What year did this treaty officially take effect?”",
          correctIndex: 1,
          feedback: "Exact historical facts used in schoolwork should be confirmed.",
        },
        {
          id: "M3-8-3",
          prompt: "“Quiz me on the definitions from my own study notes.”",
          correctIndex: 0,
          feedback: "The AI is using material you provided, so you can compare its questions with your notes. Still watch for mistakes.",
        },
        {
          id: "M3-8-4",
          prompt: "“Give me three academic sources proving this claim.”",
          correctIndex: 1,
          feedback: "Never assume generated sources actually exist or support the claim.",
        },
        {
          id: "M3-8-5",
          prompt: "“Explain this definition from my teacher's handout in simpler words.”",
          correctIndex: 0,
          feedback: "Right — this only rephrases material from a source you already have, so you can quickly compare it against the original if anything seems off.",
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "takeaway",
      id: "M3-takeaway",
      quote: "AI gives you information to judge — not information you automatically have to believe.",
      continueLabel: "Module Challenge",
    },
  ],
  quizBank: [
    {
      id: "M3-Q1",
      moduleId: "module3",
      pattern: "evidence_check",
      stem: "AI gives you a statistic for your presentation slide. What is the best way to check it?",
      context: [{ quote: "About 1 in 4 teens in Brookfield volunteer at least once a month." }],
      options: [
        {
          text: "Ask a second AI chatbot and use the number if both agree",
          feedback: "Two AI tools can repeat the same mistake. Agreeing with each other is not an outside check.",
        },
        {
          text: "Search the number and use it if any website repeats it",
          feedback: "Any website could have copied the same wrong number. The source you check needs to be reliable.",
        },
        {
          text: "Find the number in a reliable source, like a survey report",
          feedback: "An exact-looking number can still be wrong. Confirm it in a reliable source that does not depend on the AI.",
        },
        {
          text: "Change it to “many teens” so it no longer needs checking",
          feedback: "A vaguer claim still rests on a number nobody checked. Making it fuzzy does not make it true.",
        },
      ],
      correctIndex: 2,
      concept: "verification",
      correction: {
        prompt: "AI tells you a river in your province is 1,200 km long. You want the number for a map project. Which counts as confirming it?",
        options: ["Getting the same number from a different AI app", "Finding the length in an atlas or reliable reference"],
        correctIndex: 1,
      },
    },
    {
      id: "M3-Q2",
      moduleId: "module3",
      pattern: "find_the_problem",
      stem: "Which of these is an example of an AI hallucination?",
      options: [
        {
          text: "AI lists a novel by a real author, but that author never wrote it",
          feedback: "A hallucination is false or made-up information, often stated with confidence. An invented book fits.",
        },
        {
          text: "AI explains a real event correctly but leaves out some details",
          feedback: "Missing details can be a problem, but the information given is not made up. That is not a hallucination.",
        },
        {
          text: "AI says it is not sure and suggests checking a textbook",
          feedback: "Admitting uncertainty is the opposite of inventing an answer. Nothing here is made up.",
        },
        {
          text: "AI argues for one side of a debate and skips the other side",
          feedback: "That is a sign of possible bias, which is a different problem from inventing false information.",
        },
      ],
      correctIndex: 0,
      concept: "hallucination",
      correction: {
        prompt: "AI calmly tells you the Maple Creek library was named after a famous inventor. The library's own website says it was named after a local teacher. What might have happened?",
        options: ["AI may have made up the detail", "AI sounded too sure to be inventing it"],
        correctIndex: 0,
      },
    },
    {
      id: "M3-Q3",
      moduleId: "module3",
      pattern: "best_next_move",
      stem: "AI gives you a quotation from your class novel, with a page number. You check that page and the pages around it, but you cannot find the quotation. What should you do?",
      options: [
        {
          text: "Use it, but write “page unknown” instead of the page number",
          feedback: "The page number is not the real problem. The quotation itself may not exist in the book.",
        },
        {
          text: "Ask AI for the correct page and use the new page number",
          feedback: "AI can invent a second page number as easily as the first. The quotation is still unconfirmed.",
        },
        {
          text: "Use it, since it fits the book's characters and themes",
          feedback: "AI can invent lines that sound just like the book. Fitting the themes does not mean the author wrote it.",
        },
        {
          text: "Leave it out unless you can find it in the book yourself",
          feedback: "If you cannot confirm a quotation in the original source, do not present it as real.",
        },
      ],
      correctIndex: 3,
      concept: "invented_quote",
      correction: {
        prompt: "AI gives you a line from a famous speech for your poster. You search the full text of the speech and those words are not there. Use the line?",
        options: ["Yes, if I name the speaker under it", "No, not until I find it in the speech"],
        correctIndex: 1,
      },
    },
    {
      id: "M3-Q4",
      moduleId: "module3",
      pattern: "evidence_check",
      stem: "Your teacher lets you use AI to suggest websites, but you must check every source you cite. AI suggests a page for your claim that beavers help wetlands. You click the link and the page is real. What still needs checking?",
      options: [
        {
          text: "Whether the page title matches the title AI gave you",
          feedback: "A matching title shows the page exists. It does not show the page supports your claim.",
        },
        {
          text: "Whether the page actually says what AI claimed it says",
          feedback: "A real source only helps if it supports the exact claim you are using it for. Read it and check.",
        },
        {
          text: "Nothing more, since the page loads and looks professional",
          feedback: "A page can be real and professional and still say nothing about your claim.",
        },
        {
          text: "Whether AI can find two more pages on the same topic",
          feedback: "More AI suggestions only give you more pages to check. They do not check this one.",
        },
      ],
      correctIndex: 1,
      concept: "source_verification",
      correction: {
        prompt: "AI cites a real magazine article for your claim that octopuses have three hearts. You open it, and the article is only about how octopuses change colour. Can you cite it for the hearts claim?",
        options: ["Yes, because the article is real", "No, because it is about something else"],
        correctIndex: 1,
      },
    },
    {
      id: "M3-Q5",
      moduleId: "module3",
      pattern: "best_next_move",
      stem: "For a class discussion, you ask AI whether your town should build a new highway. Its answer lists only the benefits for drivers. What is the best next step?",
      options: [
        {
          text: "Ask the same question again and use the new answer instead",
          feedback: "A new answer can lean the same way. Asking again does not tell you whose view is missing.",
        },
        {
          text: "Ask AI to confirm that its answer is balanced and fair",
          feedback: "AI saying it is fair does not make it fair. You still need to look for the missing views.",
        },
        {
          text: "Look into how others, like nearby residents, see the plan",
          feedback: "When a topic has different sides, ask whose viewpoint is missing and look for it.",
        },
        {
          text: "Use it, since the facts about drivers seem accurate",
          feedback: "Accurate facts can still tell only one side. Bias is often about what is left out.",
        },
      ],
      correctIndex: 2,
      concept: "bias",
      correction: {
        prompt: "AI summarizes a debate about school uniforms using only quotes from principals. What should you look for next?",
        options: ["More quotes from other principals", "Views from students and families"],
        correctIndex: 1,
      },
    },
    {
      id: "M3-Q6",
      moduleId: "module3",
      pattern: "find_the_problem",
      stem: "You ask AI the same history question twice and get two different years for the same event. What does this tell you?",
      options: [
        {
          text: "At least one answer may be wrong, so check a reliable source",
          feedback: "When AI gives different answers, it is not an automatic authority. Check outside the AI.",
        },
        {
          text: "The second answer is right, since AI fixed its own mistake",
          feedback: "A newer answer is not more likely to be correct. AI can be wrong on any try.",
        },
        {
          text: "Ask a third time and use the year that comes up twice",
          feedback: "Getting the same year twice from the same AI is still not an outside check.",
        },
        {
          text: "Your question was unclear, so reword it and trust the next one",
          feedback: "Rewording can help, but the next answer still needs checking before you trust it.",
        },
      ],
      correctIndex: 0,
      concept: "uncertainty",
      correction: {
        prompt: "AI gives you two different spellings for the capital city of a country you are studying. What should you do?",
        options: ["Use the spelling AI gave most recently", "Check an atlas or reliable reference"],
        correctIndex: 1,
      },
    },
    {
      id: "M3-Q7",
      moduleId: "module3",
      pattern: "compare",
      stem: "You are using AI while making a history poster about your town. Which AI output most needs checking before it goes on the poster?",
      options: [
        {
          text: "A list of colour ideas for the poster's title and headings",
          feedback: "Colour ideas are a design choice, not a factual claim. There is nothing to verify.",
        },
        {
          text: "Quiz questions based on the notes you already wrote",
          feedback: "This uses your own notes as the material, so you can compare against them. It is not going on the poster.",
        },
        {
          text: "A suggestion for how to split the poster into four sections",
          feedback: "A layout idea is an opinion you can judge yourself. It is not a fact to confirm.",
        },
        {
          text: "The year your town was founded, for the poster's timeline",
          feedback: "Important facts, dates and numbers that others will read as true are the ones to confirm.",
        },
      ],
      correctIndex: 3,
      concept: "verification_priority",
      correction: {
        prompt: "Which AI output needs more checking before you use it?",
        options: ["A rhyme idea for your poem's last line", "The distance between two cities for your report"],
        correctIndex: 1,
      },
    },
    {
      id: "M3-Q8",
      moduleId: "module3",
      pattern: "evidence_check",
      stem: "AI gives you a fact for your science report. You ask, “Are you sure?” It replies, “Yes, this is well documented.” What does that reply show?",
      options: [
        {
          text: "The fact is confirmed, since AI checked its own answer",
          feedback: "AI agreeing with itself is not a check. Nothing outside the AI has looked at the fact.",
        },
        {
          text: "Only that AI repeated itself; the fact still needs a source",
          feedback: "Asking AI “Are you sure?” is not independent evidence. Confirm the fact in a reliable source.",
        },
        {
          text: "The fact is likely true, since AI would admit a mistake",
          feedback: "AI does not reliably notice its own errors. It can repeat a wrong answer with confidence.",
        },
        {
          text: "The fact is safe to use once AI names a source for it",
          feedback: "AI can name sources that do not exist or do not say this. A named source still needs opening.",
        },
      ],
      correctIndex: 1,
      concept: "independent_confirmation",
      correction: {
        prompt: "A website states a surprising fact. As proof, it links to another page on the same website. Is that independent confirmation?",
        options: ["Yes", "No"],
        correctIndex: 1,
      },
    },
  ],
  review: {
    heading: "AI can sound sure and still be wrong",
    bulletGroups: [
      { heading: "Stop", items: ["Do not automatically trust the answer."] },
      { heading: "Check", items: ["Look closely at important facts, claims, statistics, quotes, and sources."] },
      { heading: "Confirm", items: ["Use another reliable source."] },
    ],
    blocks: [{ quote: "Asking AI “Are you sure?” is not the same as independent verification." }],
    continueLabel: "Try Again",
  },
};
