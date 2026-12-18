import type { ModuleContent } from "../types";

export const module2: ModuleContent = {
  id: "module2",
  title: "Make AI Coach You",
  goalSummary: "tutor/coach/practice uses",
  targetTime: "5–6 min",
  screens: [
    {
      type: "info",
      id: "M2-1",
      heading: "Same AI. Very different job.",
      blocks: [
        { quote: "Do my science questions." },
        "and",
        { quote: "Ask me one science question at a time. Don't show the answer until I respond." },
        "Same AI. Very different job.",
      ],
      sections: [
        {
          heading: "Four useful AI jobs",
          blocks: ["Instead of making AI your answer machine, try making it your:"],
          bulletGroups: [
            { heading: "Tutor", items: ["“Explain this in simpler language.”"] },
            { heading: "Coach", items: ["“Give me one hint without solving it.”"] },
            { heading: "Practice partner", items: ["“Quiz me one question at a time.”"] },
            { heading: "Feedback tool", items: ["“Tell me where my explanation is unclear. Don't rewrite it.”"] },
          ],
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M2-3",
      heading: "Improve the prompt",
      blocks: [
        "Weak:",
        { quote: "Help me with fractions." },
        "Better:",
        {
          quote:
            "I don't understand how to add fractions with different denominators. Explain it simply and give me one example. Then give me a question to try myself.",
        },
        "You do not need fancy prompt-writing skills.",
      ],
      bulletGroups: [
        {
          heading: "Tell AI:",
          items: ["what you are stuck on", "what kind of help you want", "what you still want to do yourself"],
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M2-4",
      heading: "Writing coach scenario",
      context: [
        "You have written a social studies response and are not sure your ideas make sense.",
        "Your teacher allows AI feedback on it, but not AI writing.",
      ],
      prompt: "What should you ask AI?",
      options: [
        {
          label: "“Ask me two questions about ideas that need more explaining.”",
          feedback: "Strong choice. AI helps you notice weaknesses, but the improvements still come from you.",
        },
        {
          label: "“Rewrite any parts that don't make sense so I can compare.”",
          feedback: "Comparing sounds harmless, but the rewritten parts are AI's writing, and they are easy to copy.",
        },
        {
          label: "“Make my ideas clearer, but keep my words as much as you can.”",
          feedback: "Keeping your words still leaves AI doing the revising. Feedback would point out the unclear idea and let you fix it.",
        },
        {
          label: "“Write a short example response so I can see what good looks like.”",
          feedback: "An example response is AI writing, and it doesn't tell you whether your own ideas make sense.",
        },
      ],
      correctIndex: 0,
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M2-5",
      heading: "Help can come in levels",
      blocks: ["When really stuck, try:"],
      bulletGroups: [
        {
          items: [
            "Question — “Ask me a question that might get me unstuck.”",
            "Hint — “Give me one small hint.”",
            "Example — “Show me a different example.”",
            "Explanation — “Explain the idea again in simpler language.”",
          ],
        },
      ],
      note: "Then try the work yourself.",
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M2-6",
      heading: "Study mode",
      blocks: [
        "Weak:",
        { quote: "Tell me everything I need to know about ecosystems." },
        "Better:",
        {
          quote:
            "Quiz me on ecosystems one question at a time. After I answer, tell me what I got right and what I should review.",
        },
        "Why stronger? Because you have to retrieve the information from your own brain.",
      ],
      sections: [
        {
          heading: "Break down a task",
          blocks: [
            { quote: "Help me break this assignment into five small steps. Don't create the actual content for me." },
            "This can help you start without handing over the assignment.",
          ],
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M2-8-1",
      eyebrow: "Build a Better Request",
      prompt: "I'm studying for a test on cells…",
      options: [
        { label: "…summarize the chapter so I can reread it.", feedback: "Rereading feels like studying, but it doesn't ask you to remember anything yourself." },
        { label: "…write a study sheet that I can memorize.", feedback: "A study sheet can help, but it doesn't ask you to retrieve anything yourself." },
        {
          label: "…explain every part of the cell in detail.",
          feedback: "An explanation helps when you don't understand something. Before a test, you also need to practise remembering.",
        },
        {
          label: "…quiz me one question at a time and check it.",
          feedback: "This makes you retrieve the answer yourself, which is what studying is for.",
        },
      ],
      correctIndex: 3,
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M2-8-2",
      eyebrow: "Build a Better Request",
      prompt: "I'm stuck on this equation…",
      options: [
        { label: "…give me one hint about what to try next.", feedback: "A hint keeps the problem-solving with you." },
        { label: "…show me the full solution so I can follow it.", feedback: "Following a solution is easier than finding one. It hands over the exact work you're supposed to practise." },
        { label: "…do the first step so I can get started.", feedback: "Getting started is often the hardest part to learn, and AI would be doing it for you." },
        { label: "…tell me the answer so I can work backwards.", feedback: "Knowing the answer removes most of the problem-solving you still need to do." },
      ],
      correctIndex: 0,
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M2-8-3",
      eyebrow: "Build a Better Request",
      prompt: "Here is my own project idea…",
      options: [
        { label: "…improve it and show me the stronger version.", feedback: "The stronger version would be AI's idea built on top of yours." },
        { label: "…give me three better ideas to choose from.", feedback: "Choosing from AI's ideas swaps your idea for AI's, which isn't feedback." },
        {
          label: "…ask me questions that could help me develop it.",
          feedback: "Questions push your thinking without taking over your idea.",
        },
        { label: "…add the details that it is missing.", feedback: "The added details would be AI's thinking, not yours." },
      ],
      correctIndex: 2,
      continueLabel: "Continue",
    },
    {
      type: "takeaway",
      id: "M2-takeaway",
      quote: "Do not just ask AI for help. Decide what kind of help will keep you thinking.",
      continueLabel: "Module Challenge",
    },
  ],
  quizBank: [
    {
      id: "M2-Q1",
      moduleId: "module2",
      pattern: "best_next_move",
      stem: "You have a test on 15 vocabulary words on Friday. Which request gives you the most useful practice?",
      options: [
        {
          text: "“Give me clear definitions of all 15 words to read over.”",
          feedback: "Reading definitions can help, but it gives you less practice remembering them.",
        },
        {
          text: "“Make up a memory trick for each of the 15 words.”",
          feedback: "Memory tricks can help, but here AI does the work of connecting each word to its meaning.",
        },
        {
          text: "“Give me one word at a time and let me define it first.”",
          feedback: "Retrieving the definitions yourself turns AI into practice instead of an answer sheet.",
        },
        {
          text: "“Use each of the 15 words in an example sentence for me.”",
          feedback: "Example sentences show the words in use, but you are still only reading, not remembering.",
        },
      ],
      correctIndex: 2,
      concept: "retrieval_practice",
      correction: {
        prompt: "You're studying the parts of a plant for a quiz. Which request makes you remember them yourself?",
        options: ["“Make me a neat chart of each part and its job.”", "“Name a plant part and let me say what it does.”"],
        correctIndex: 1,
      },
    },
    {
      id: "M2-Q2",
      moduleId: "module2",
      pattern: "best_next_move",
      stem:
        "A paragraph in your science textbook makes no sense to you. Tomorrow you have to answer questions about it yourself. Which request helps most?",
      options: [
        {
          text: "“Answer the review questions on this page so I can study them.”",
          feedback: "Studying AI's answers skips the understanding you will need to answer questions yourself tomorrow.",
        },
        {
          text: "“Copy out the key sentences from this paragraph for my notes.”",
          feedback: "The key sentences are the same ones that confused you. Copying them doesn't make them clearer.",
        },
        {
          text: "“Summarize the paragraph in one sentence so I can skip reading it.”",
          feedback: "A one-line summary can leave out what you were confused about, and you still won't understand it.",
        },
        {
          text: "“Explain this in simpler words and give me an everyday example.”",
          feedback: "AI acts as a tutor: it helps you understand the content, and the answering stays with you.",
        },
      ],
      correctIndex: 3,
      concept: "explanation",
      correction: {
        prompt: "The word “coefficient” in your math lesson confuses you. Which request builds your understanding?",
        options: ["“Explain coefficient simply, with one small example.”", "“Find every coefficient in my homework for me.”"],
        correctIndex: 0,
      },
    },
    {
      id: "M2-Q3",
      moduleId: "module2",
      pattern: "compare",
      stem:
        "You want AI's feedback on your persuasive paragraph, and you plan to make every change yourself. Which request matches that plan?",
      options: [
        {
          text: "“Fix anything that sounds weak, and keep the rest of my wording.”",
          feedback: "Keeping most of your wording still lets AI do the fixing, which is the part you planned to do.",
        },
        {
          text: "“Point out my least convincing reason and explain what's missing.”",
          feedback: "AI shows you where to look and why, while every rewriting decision stays with you.",
        },
        {
          text: "“Show me how you'd rewrite my weakest reason, as an example.”",
          feedback: "An example rewrite of your own sentence is AI's version of your work, and easy to copy.",
        },
        {
          text: "“Give me a stronger reason I could add to my paragraph.”",
          feedback: "A new reason is content AI created, not feedback on the reasons you wrote.",
        },
      ],
      correctIndex: 1,
      concept: "feedback_vs_rewriting",
      correction: {
        prompt: "You want feedback on your lab report conclusion and will revise it yourself. Which request fits?",
        options: ["“Rewrite my conclusion so it matches my results.”", "“Does my conclusion match my results? Where not?”"],
        correctIndex: 1,
      },
    },
    {
      id: "M2-Q4",
      moduleId: "module2",
      pattern: "boundary_check",
      stem:
        "Your teacher allows AI to help you plan a big research project, but the research and writing must be yours. Which request stays inside that permission?",
      options: [
        {
          text: "“Break this project into smaller steps with a rough timeline.”",
          feedback: "AI reduces the size of the task without doing the research or the writing.",
        },
        {
          text: "“Write a first draft I can use as a plan and then replace.”",
          feedback: "A draft is writing, even if you call it a plan. AI would be creating the work first.",
        },
        {
          text: "“List the main facts my project should include in each section.”",
          feedback: "Finding the main facts is the research your teacher wants you to do.",
        },
        {
          text: "“Write the opening sentence for each part of my project.”",
          feedback: "Opening sentences are part of the writing, so this goes past planning.",
        },
      ],
      correctIndex: 0,
      concept: "task_breakdown",
      correction: {
        prompt: "Your teacher allows AI for planning a science poster, but the poster must be yours. Which request fits?",
        options: ["“Suggest an order to do my poster tasks in.”", "“Write the text for each box on my poster.”"],
        correctIndex: 0,
      },
    },
    {
      id: "M2-Q5",
      moduleId: "module2",
      pattern: "best_next_move",
      stem:
        "You tried a math problem, then asked AI for one hint. You're still stuck. What's the best next request?",
      options: [
        {
          text: "“Now just show me the full solution to my problem.”",
          feedback: "Jumping to the full solution skips the levels of help that could still leave the solving to you.",
        },
        {
          text: "“Do the next step of my problem, and I'll take it from there.”",
          feedback: "That step is part of the problem you're meant to solve. Other kinds of help come before that.",
        },
        {
          text: "“Give me the answer so I can check my thinking against it.”",
          feedback: "Once you see the answer, the problem is mostly solved for you.",
        },
        {
          text: "“Show me a similar example, then I'll try mine again.”",
          feedback: "Step up one level of help at a time. An example on a different problem leaves yours for you to solve.",
        },
      ],
      correctIndex: 3,
      concept: "graduated_help",
      correction: {
        prompt: "A hint didn't get you unstuck on a grammar exercise. Which is the better next level of help?",
        options: ["“Correct this sentence so I can see the answer.”", "“Explain the rule again more simply, then let me retry.”"],
        correctIndex: 1,
      },
    },
    {
      id: "M2-Q6",
      moduleId: "module2",
      pattern: "prompt_repair",
      stem: "You want to improve your own project idea, but this request hands the idea over to AI. Which version fixes it?",
      context: [{ quote: "Give me a better project idea than mine." }],
      options: [
        {
          text: "“Give me three ideas like mine, and I'll mix them with my own.”",
          feedback: "Mixing in AI's ideas still lets AI do part of the idea work.",
        },
        {
          text: "“Ask me three questions that would help me improve my idea.”",
          feedback: "Questions push your thinking without replacing it.",
        },
        {
          text: "“Rewrite my idea so it sounds more interesting and original.”",
          feedback: "A rewrite hands your idea over to AI in different words.",
        },
        {
          text: "“Tell me what's weak about my idea and how you'd change it.”",
          feedback: "Naming what's weak is useful, but “how you'd change it” gives AI's version of your idea.",
        },
      ],
      correctIndex: 1,
      concept: "coaching_questions",
      correction: {
        prompt: "You have an idea for a short story. Which request keeps the story idea yours?",
        options: ["“Give me a better plot twist for my story.”", "“Ask me what my main character wants most.”"],
        correctIndex: 1,
      },
    },
    {
      id: "M2-Q7",
      moduleId: "module2",
      pattern: "compare",
      stem: "You're reviewing for a test on the water cycle. Which study request makes you do the most thinking?",
      options: [
        {
          text: "“Explain the water cycle to me again, step by step.”",
          feedback: "A clear explanation helps you understand, but you are listening rather than recalling.",
        },
        {
          text: "“Make a colourful diagram of the water cycle I can study.”",
          feedback: "A diagram is something to look at. AI did the organizing, and you still haven't recalled anything.",
        },
        {
          text: "“Have me explain the water cycle, then tell me what I missed.”",
          feedback: "You have to recall and explain it yourself, then you find out exactly what to review.",
        },
        {
          text: "“Give me the five key facts about the water cycle to memorize.”",
          feedback: "Memorizing a list can help later, but you start by reading AI's version instead of recalling what you know.",
        },
      ],
      correctIndex: 2,
      concept: "active_study",
      correction: {
        prompt: "You're studying for a French vocabulary quiz. Which takes more effort from your memory?",
        options: ["Telling AI each meaning before it shows you", "Reading AI's list of words with their meanings"],
        correctIndex: 0,
      },
    },
    {
      id: "M2-Q8",
      moduleId: "module2",
      pattern: "compare",
      stem:
        "A strong learning prompt says what you're stuck on, what kind of help you want, and what you'll still do yourself. Which prompt does all three?",
      options: [
        {
          text: "“I'm stuck on why seasons happen. Explain it simply, then quiz me.”",
          feedback: "It names the problem, the kind of help, and what you will still do: answer the quiz.",
        },
        {
          text: "“I'm stuck on why seasons happen. Please explain the whole topic.”",
          feedback: "It names the problem and asks for an explanation, but leaves out anything you will do yourself.",
        },
        {
          text: "“I'm stuck on why seasons happen. I'll try the questions myself after.”",
          feedback: "It says what you're stuck on and what you'll do, but not what kind of help you want from AI.",
        },
        {
          text: "“I'm stuck on why seasons happen. Explain it, then write my answer.”",
          feedback: "It names the problem and the help, but hands your part of the work to AI.",
        },
      ],
      correctIndex: 0,
      concept: "clear_learning_prompt",
      correction: {
        prompt: "Which prompt tells AI exactly what you are stuck on?",
        options: ["“Help me with my fractions homework.”", "“I don't get why we flip the second fraction when dividing.”"],
        correctIndex: 1,
      },
    },
  ],
  review: {
    heading: "Make AI coach you",
    bulletGroups: [
      {
        heading: "When you need help, try asking for:",
        items: ["a simpler explanation", "one example", "one question", "one hint", "feedback", "smaller steps"],
      },
    ],
    blocks: [
      "Instead of:",
      { quote: "Do this for me." },
      "Try:",
      { quote: "Help me do this myself." },
    ],
    continueLabel: "Try Again",
  },
};
