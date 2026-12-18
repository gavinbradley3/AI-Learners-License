import type { FinalQuestion } from "../types";

export const finalChallengeBank: readonly FinalQuestion[] = [
  {
    id: "F1",
    category: "support",
    pattern: "boundary_check",
    stem: "Which statement about this request is most accurate?",
    context: [
      "Your English teacher says:",
      { quote: "Write your own draft first. After that, AI may give feedback, but every revision must be yours." },
      "You finish your draft and type:",
      { quote: "Tell me which part of my argument is least convincing and explain why. Don't rewrite it." },
    ],
    options: [
      {
        text: "It fits: AI points out a weak part, and the revising is still yours.",
        feedback: "Right. Naming a weakness and explaining it is feedback. Deciding how to fix it is the part that stays with you.",
      },
      {
        text: "It fits only if you also ask AI to show a stronger version to compare.",
        feedback: "A stronger version is AI writing the revision. The teacher said the revisions must be yours.",
      },
      {
        text: "It goes too far: explaining why a part is weak is the same as fixing it.",
        feedback: "Explaining a problem is not the same as solving it. You still have to decide what to change and write it.",
      },
      {
        text: "It goes too far: AI feedback should only cover spelling, not your argument.",
        feedback: "The teacher allowed feedback without limiting it to spelling. Don't add a rule the teacher didn't give.",
      },
    ],
    correctIndex: 0,
    concept: "feedback_vs_rewriting",
    correction: {
      prompt: "A science teacher allows AI feedback on lab reports, but the revisions must be yours. Which request fits?",
      options: ["“Rewrite my conclusion so it uses more evidence.”", "“Which part of my conclusion needs more evidence?”"],
      correctIndex: 1,
    },
  },
  {
    id: "F2",
    category: "support",
    pattern: "boundary_check",
    stem: "Which statement is most accurate?",
    context: [
      "Your design teacher says:",
      { quote: "I want to see the ideas you can generate yourself. Do not use AI during brainstorming." },
      "You think of three ideas, then ask AI for ten more before choosing your favourite.",
    ],
    options: [
      {
        text: "Fine, as long as the idea you finally pick is one of your own three.",
        feedback: "The teacher said no AI during brainstorming at all. Seeing AI's ten ideas can shape your thinking even if you pick your own.",
      },
      {
        text: "Fine, because AI only added options and you still made the choice.",
        feedback: "Choosing is a different skill from generating. The teacher is marking the ideas you can come up with.",
      },
      {
        text: "Not fine, because AI generated ideas during the part being marked.",
        feedback: "Right. The teacher is assessing where the ideas come from, so AI ideas in the brainstorm replace that skill.",
      },
      {
        text: "Not fine, but only because you didn't tell your teacher about AI's ideas.",
        feedback: "Being open is good, but telling the teacher wouldn't fix it. AI still generated ideas in the part being marked.",
      },
    ],
    correctIndex: 2,
    concept: "assessed_skill",
    correction: {
      prompt: "Your music task marks whether you can compose your own melody. You write two bars, then ask AI to write the next two. Does that fit the task?",
      options: ["Yes", "No"],
      correctIndex: 1,
    },
  },
  {
    id: "F3",
    category: "permission",
    pattern: "compare",
    stem: "Which use of AI fits this permission?",
    context: [
      "Your teacher says:",
      { quote: "You may use AI to brainstorm possible documentary topics, but the research and script must be your own." },
    ],
    options: [
      {
        text: "Ask AI for ten topics, plus a short fact list for each to start your research.",
        feedback: "Topic ideas are allowed, but a fact list is research. Permission for one stage doesn't cover the next one.",
      },
      {
        text: "Ask AI for ten possible topics, then choose one and research it yourself.",
        feedback: "Right. AI helps with the stage the teacher opened up, and the research and script stay yours.",
      },
      {
        text: "Write your own script, then ask AI to rewrite the narration so it flows.",
        feedback: "The script must be your own. Having AI rewrite the narration moves AI into the script stage.",
      },
      {
        text: "Choose your own topic, then ask AI which sources you should use.",
        feedback: "Picking sources is part of the research, which the teacher kept for you.",
      },
    ],
    correctIndex: 1,
    concept: "permission_context",
    correction: {
      prompt: "A teacher allows AI to suggest titles for your poem, but the poem must be yours. Which use fits?",
      options: ["“Suggest five titles for my finished poem.”", "“Suggest a stronger first line for my poem.”"],
      correctIndex: 0,
    },
  },
  {
    id: "F4",
    category: "tutor",
    pattern: "best_next_move",
    stem: "AI homework help is allowed, and the homework checks whether you can solve problems like this one. You've tried twice and can't find your next step. Which request fits best?",
    options: [
      {
        text: "“Show me the full worked solution so I can study how it works.”",
        feedback: "Studying a solution can feel useful, but AI would be solving the exact problem you're meant to solve.",
      },
      {
        text: "“Tell me the final answer so I can work backward from it.”",
        feedback: "Knowing the answer skips the reasoning the homework is checking.",
      },
      {
        text: "“Check my work and correct the steps I got wrong.”",
        feedback: "Correcting your steps means AI does the fixing. A smaller nudge would leave that thinking to you.",
      },
      {
        text: "“Here is what I tried. Give me one hint about my next step.”",
        feedback: "Right. You've already tried, and one hint gets you moving while the solving stays yours.",
      },
    ],
    correctIndex: 3,
    concept: "productive_struggle",
    correction: {
      prompt: "You're stuck halfway through a science problem after trying it yourself. Which request keeps more of the thinking with you?",
      options: ["“Ask me a question that might help me spot my next step.”", "“Finish the problem and explain each step.”"],
      correctIndex: 0,
    },
  },
  {
    id: "F5",
    category: "verification",
    pattern: "evidence_check",
    stem: "What should you do next?",
    context: [
      "AI gives you this citation to support a claim in your report:",
      { quote: "Chen, Melissa. Digital Learning in Canadian Schools. Alberta Education Research Journal, 2025." },
      "You search and find that a journal with that name exists.",
    ],
    options: [
      {
        text: "Cite it, since you have now confirmed that the journal is real.",
        feedback: "A real journal doesn't prove this article exists or says what AI claims. AI can attach made-up articles to real names.",
      },
      {
        text: "Find the actual article and check that it says what AI claimed.",
        feedback: "Right. A source has to exist and also support your point before you rely on it.",
      },
      {
        text: "Ask AI to confirm the article supports your claim before citing it.",
        feedback: "AI checking its own citation is not independent. You need to see the article yourself.",
      },
      {
        text: "Cite it, but add a note that AI found it so your teacher knows.",
        feedback: "Being open about using AI is good, but a note doesn't check whether the source is real or accurate.",
      },
    ],
    correctIndex: 1,
    concept: "source_verification",
    correction: {
      prompt: "AI says a website supports your point about city bike lanes. The website is real. Is that enough to cite it for that point?",
      options: ["Yes", "No"],
      correctIndex: 1,
    },
  },
  {
    id: "F6",
    category: "support",
    pattern: "find_the_problem",
    stem: "Your reading response is marked on your own interpretation of the story. AI writes a full response. You rewrite several sentences and add your own opening. What is the main problem?",
    options: [
      {
        text: "The interpretation being marked still came from AI, not from you.",
        feedback: "Right. Changing sentences doesn't change whose ideas they are. The marked thinking is still AI's.",
      },
      {
        text: "You changed too few sentences for the wording to count as yours.",
        feedback: "Changing more sentences wouldn't fix it. The problem is who came up with the interpretation.",
      },
      {
        text: "You should have asked AI to copy your writing style from the start.",
        feedback: "Matching your style would only hide the problem. The interpretation would still be AI's.",
      },
      {
        text: "Your new opening may not match the tone of AI's other paragraphs.",
        feedback: "Tone is a small polish issue. The bigger problem is that AI did the thinking being assessed.",
      },
    ],
    correctIndex: 0,
    concept: "superficial_rewriting",
    correction: {
      prompt: "AI writes your lab conclusion, and you change every sentence into your own words. Who did the reasoning the conclusion is marked on?",
      options: ["You", "AI"],
      correctIndex: 1,
    },
  },
  {
    id: "F7",
    category: "tutor",
    pattern: "prompt_repair",
    stem: "Which change gives you the most real practice?",
    context: ["You're studying for a science quiz on cells and type:", { quote: "Tell me everything about cells." }],
    options: [
      {
        text: "“Make a short summary of cells that I can reread before the quiz.”",
        feedback: "Rereading feels familiar, but it doesn't make you pull answers from memory the way a quiz will.",
      },
      {
        text: "“Explain each part of a cell in simple words, one at a time.”",
        feedback: "Simple explanations help you understand, but you're still reading, not practising recall.",
      },
      {
        text: "“Quiz me on cells one question at a time and wait for my answer.”",
        feedback: "Right. Answering from memory is the same kind of thinking the quiz will ask for.",
      },
      {
        text: "“List the cell facts that are most likely to be on my quiz.”",
        feedback: "AI doesn't know what your teacher put on the quiz, and a list is still something you just read.",
      },
    ],
    correctIndex: 2,
    concept: "retrieval_practice",
    correction: {
      prompt: "You're reviewing French vocabulary. Which gives you more practice?",
      options: ["Reading a list of words with their meanings", "Seeing each word and saying its meaning first"],
      correctIndex: 1,
    },
  },
  {
    id: "F8",
    category: "verification",
    pattern: "evidence_check",
    stem: "What should you do?",
    context: [
      "AI says:",
      { quote: "Exactly 71.4% of Canada's freshwater is located in Ontario." },
      "It gives no source. You want the statistic on a slide.",
    ],
    options: [
      {
        text: "Use it, since an exact decimal shows AI worked it out carefully.",
        feedback: "An exact number can be made up just as easily as a rounded one. Precision isn't proof.",
      },
      {
        text: "Look for the statistic in a reliable source before you use it.",
        feedback: "Right. An unsourced statistic needs an independent check before it goes on your slide.",
      },
      {
        text: "Use it, but round it to 71% in case the decimal is a bit off.",
        feedback: "Rounding doesn't help if the whole number is wrong. It still hasn't been checked.",
      },
      {
        text: "Ask a different AI chatbot and use it if both give the same number.",
        feedback: "Two AI tools can repeat the same mistake. A match between them isn't independent checking.",
      },
    ],
    correctIndex: 1,
    concept: "verification",
    correction: {
      prompt: "AI says your town has exactly 1,284 trees in its parks and gives no source. Does the exact number show it is correct?",
      options: ["Yes", "No"],
      correctIndex: 1,
    },
  },
  {
    id: "F9",
    category: "privacy",
    pattern: "best_next_move",
    stem: "A classmate privately messages you that they're struggling with a friendship. You want AI's advice on how to help. Which request best protects your classmate?",
    options: [
      {
        text: "Paste their message, but replace their name with “my friend.”",
        feedback: "Removing the name still shares their private words, which weren't yours to pass on.",
      },
      {
        text: "Leave out their name, but include their class, team, and what happened.",
        feedback: "Class, team, and specific events can still point to one person. Leaving out a name isn't enough.",
      },
      {
        text: "Share a screenshot of only the most important part of their message.",
        feedback: "Even part of a screenshot shares their private message, and it may show names or details too.",
      },
      {
        text: "Ask how to support a friend in a falling-out, with no private details.",
        feedback: "Right. A general question gets you useful advice without sharing anything your classmate told you privately.",
      },
    ],
    correctIndex: 3,
    concept: "privacy",
    correction: {
      prompt: "You want AI advice about two group members who disagree. Which is better to type?",
      options: ["“Mira and Tobi from 8B disagree about our plan. How can I help?”", "“Two group members disagree about our plan. How can I help?”"],
      correctIndex: 1,
    },
  },
  {
    id: "F10",
    category: "permission",
    pattern: "compare",
    stem: "Your teacher allows AI to help organize a presentation, but says all ideas and research must be yours. Which request fits?",
    options: [
      {
        text: "“Here are my six ideas. Suggest two possible orders for my slides.”",
        feedback: "Right. AI helps arrange ideas you already have, and the ideas and research stay yours.",
      },
      {
        text: "“Here are my six ideas. Add two more so the talk feels complete.”",
        feedback: "Adding ideas goes past organizing. The teacher said the ideas must be yours.",
      },
      {
        text: "“Here are my six ideas. Find a fact or statistic to support each.”",
        feedback: "Finding supporting facts is research, which the teacher kept for you.",
      },
      {
        text: "“Here are my six ideas. Turn each one into finished slide text.”",
        feedback: "Writing the slides is producing the presentation, not organizing it.",
      },
    ],
    correctIndex: 0,
    concept: "process_support",
    correction: {
      prompt: "A teacher allows AI to help plan your study week, but the studying must be yours. Which request fits?",
      options: ["“Write study notes for my five topics this week.”", "“Spread my five study topics across this week.”"],
      correctIndex: 1,
    },
  },
  {
    id: "F11",
    category: "verification",
    pattern: "best_next_move",
    stem: "AI gives one answer to a science question. Your class textbook, printed ten years ago, gives a different one. What is the best next move?",
    options: [
      {
        text: "Go with AI, since the textbook is old and AI has more recent information.",
        feedback: "Newer isn't the same as correct. AI can be wrong or out of date too.",
      },
      {
        text: "Go with the textbook, since your teacher chose it for the class.",
        feedback: "The textbook is a good place to start, but an older book can be out of date. The disagreement needs checking.",
      },
      {
        text: "Check a current, reliable source, and ask your teacher if still unsure.",
        feedback: "Right. A disagreement is a reason to investigate, not a reason to guess which one to trust.",
      },
      {
        text: "Ask AI to double-check itself and use its answer if it stays the same.",
        feedback: "AI repeating itself isn't independent checking. You need a source outside the AI.",
      },
    ],
    correctIndex: 2,
    concept: "conflicting_information",
    correction: {
      prompt: "Two websites give different dates for the same event. What should you do?",
      options: ["Use the one that looks more professional", "Check another reliable source"],
      correctIndex: 1,
    },
  },
  {
    id: "F12",
    category: "tutor",
    pattern: "compare",
    stem: "Your teacher allows AI as a reading support, but your written response must be your own. You don't understand the word “consequence” in the article. Which request fits best?",
    options: [
      {
        text: "“Explain what ‘consequence’ means in the article and how it answers question 2.”",
        feedback: "Explaining the word is fine, but answering question 2 is the response you're meant to write.",
      },
      {
        text: "“Summarize the article for me so I know what to write about.”",
        feedback: "A summary that tells you what to write replaces the reading and thinking, not just one word.",
      },
      {
        text: "“Give me a sentence using ‘consequence’ that I can put in my response.”",
        feedback: "That puts AI's writing into a response that must be your own.",
      },
      {
        text: "“Explain what ‘consequence’ means and give me a simple example.”",
        feedback: "Right. Understanding one word helps you read the article, and the response is still yours to write.",
      },
    ],
    correctIndex: 3,
    concept: "explanation",
    correction: {
      prompt: "AI reading support is allowed, but your answers must be yours. You don't know the word “drought.” Which fits?",
      options: ["“What does ‘drought’ mean? Give me an example.”", "“Answer the questions that use the word ‘drought.’”"],
      correctIndex: 0,
    },
  },
  {
    id: "F13",
    category: "support",
    pattern: "find_the_problem",
    stem: "What is the main problem?",
    context: [
      "This assignment marks your ability to find and evaluate reliable sources yourself. You ask AI:",
      { quote: "Find the best three sources for me and tell me which ones are reliable." },
    ],
    options: [
      {
        text: "There is no problem, since you will still read the sources yourself.",
        feedback: "Reading them later doesn't change who found and judged them, and that's the skill being marked.",
      },
      {
        text: "AI did the finding and judging that this assignment is marking.",
        feedback: "Right. Even if the sources are real and good, AI did the exact skill your teacher wants to see.",
      },
      {
        text: "There is no problem, as long as you check that all three really exist.",
        feedback: "Checking that they exist is good practice, but AI still did the evaluating that is being assessed.",
      },
      {
        text: "AI might pick sources that are unreliable, which would lower your mark.",
        feedback: "That risk is real, but even perfect picks would be a problem here. The choosing is the marked skill.",
      },
    ],
    correctIndex: 1,
    concept: "assessed_skill",
    correction: {
      prompt: "Your science task marks whether you can design a fair test for your experiment. Should AI design the test for you?",
      options: ["Yes", "No"],
      correctIndex: 1,
    },
  },
  {
    id: "F14",
    category: "tutor",
    pattern: "boundary_check",
    stem: "Which statement is most accurate?",
    context: [
      "Your teacher gave you five approved sources and allows AI as a reading support. You paste a hard paragraph from one of them and type:",
      { quote: "Explain this paragraph in simpler language. Do not create my research notes." },
    ],
    options: [
      {
        text: "It fits: AI helps you understand, and you still write the research notes.",
        feedback: "Right. Here AI supports your reading while the research work stays with you.",
      },
      {
        text: "It doesn't fit: reading the sources on your own is part of the research.",
        feedback: "The teacher allowed AI as a reading support for these sources, so this use is inside the permission.",
      },
      {
        text: "It fits, and AI's simpler version can go straight into your notes.",
        feedback: "Copying AI's version into your notes would make AI the note-taker, which your own prompt ruled out.",
      },
      {
        text: "It fits, since any AI help is fine once the sources are approved.",
        feedback: "Approved sources don't open up every kind of help. The permission was for reading support only.",
      },
    ],
    correctIndex: 0,
    concept: "context_dependent_support",
    correction: {
      prompt: "You ask AI: “Explain this poem in simpler words.” On which assignment is that a poor fit?",
      options: ["One that marks how you interpret the poem yourself", "One that marks a poem you write after reading it"],
      correctIndex: 0,
    },
  },
  {
    id: "F15",
    category: "verification",
    pattern: "best_next_move",
    stem: "You hurt your ankle at practice. AI gives advice that could affect whether you keep playing this week. What is the best next move?",
    options: [
      {
        text: "Follow it if it matches what you already thought was wrong.",
        feedback: "Agreeing with your guess doesn't make it right. Both could be wrong.",
      },
      {
        text: "Ask AI for its sources, and follow the advice if it lists some.",
        feedback: "A list of sources can still be wrong or made up. For a health decision, check with a trusted person.",
      },
      {
        text: "Check a trusted health source and talk to an adult who can help.",
        feedback: "Right. The bigger the real-world decision, the more it matters to check and get help from an adult or health professional.",
      },
      {
        text: "Follow it, since AI health answers come from medical websites.",
        feedback: "AI can mix up or invent health information, even when it sounds medical.",
      },
    ],
    correctIndex: 2,
    concept: "stakes_and_verification",
    correction: {
      prompt: "Which AI answer needs more checking before you act on it?",
      options: ["How to care for a sprained wrist", "A fun fact for a trivia game"],
      correctIndex: 0,
    },
  },
  {
    id: "F16",
    category: "permission",
    pattern: "need_more_info",
    stem: "What should you do?",
    context: [
      "Your teacher says:",
      { quote: "You may use your usual classroom tools." },
      "You're not sure whether that includes generative AI.",
    ],
    options: [
      {
        text: "Assume it does, since AI is built into the writing app you use daily.",
        feedback: "An AI feature in a familiar app doesn't settle what the teacher meant. That's still a guess.",
      },
      {
        text: "Assume it doesn't, and avoid every tool that has an AI feature.",
        feedback: "Assuming the strictest meaning is still a guess, and it might rule out tools you're allowed to use.",
      },
      {
        text: "Ask a classmate how they read the instructions, and do the same.",
        feedback: "A classmate is guessing too. Only the teacher knows what they meant.",
      },
      {
        text: "Ask your teacher whether generative AI counts as a usual tool here.",
        feedback: "Right. When the wording is unclear, asking the person who set the rule settles it.",
      },
    ],
    correctIndex: 3,
    concept: "permission_clarification",
    correction: {
      prompt: "A project sheet says “Use any resources you need.” You're not sure that includes AI. What should you do?",
      options: ["Ask the teacher what it includes", "Take it as permission to use AI"],
      correctIndex: 0,
    },
  },
  {
    id: "F17",
    category: "support",
    pattern: "compare",
    stem: "Your teacher allows spelling and grammar feedback, but says your writing must remain your own. Which request fits?",
    options: [
      {
        text: "“Point out my grammar errors and explain each one. Don't fix them.”",
        feedback: "Right. AI shows you the problems, and you make the changes in your own writing.",
      },
      {
        text: "“Fix my grammar errors and make my sentences flow a bit better.”",
        feedback: "Making sentences flow better is rewriting, which goes past grammar feedback.",
      },
      {
        text: "“Find my grammar errors and suggest stronger words while you're at it.”",
        feedback: "Swapping in stronger words changes your writing, not just your grammar.",
      },
      {
        text: "“Check my grammar, then reword my ending so it sounds more confident.”",
        feedback: "The grammar check fits, but rewording your ending means AI is writing part of it.",
      },
    ],
    correctIndex: 0,
    concept: "feedback_vs_rewriting",
    correction: {
      prompt: "A teacher allows AI to check spelling in your speech, but the speech must be yours. Which request fits?",
      options: ["“Fix my spelling and smooth out my sentences.”", "“Underline the words I spelled wrong.”"],
      correctIndex: 1,
    },
  },
  {
    id: "F18",
    category: "verification",
    pattern: "evidence_check",
    stem: "AI explains a historical conflict. It makes one side seem completely reasonable and barely mentions the other side. What should you do?",
    options: [
      {
        text: "Ask AI if its answer is balanced, and use it if AI says it is.",
        feedback: "AI judging its own answer isn't an independent check. It may not notice what it left out.",
      },
      {
        text: "Look up the other side's view, using reliable sources.",
        feedback: "Right. A one-sided answer is a sign to find the missing perspective and the evidence for it.",
      },
      {
        text: "Keep it, since the facts it lists are correct when you check them.",
        feedback: "True facts can still tell only part of the story. What's missing matters too.",
      },
      {
        text: "Add one sentence saying the other side disagreed, then use it.",
        feedback: "One added sentence doesn't tell you what the other side thought or why.",
      },
    ],
    correctIndex: 1,
    concept: "bias",
    correction: {
      prompt: "AI describes a debate about a new school schedule but only gives the students' view. What should you look for?",
      options: ["Teachers' and families' views, from reliable sources", "A longer version of the students' view"],
      correctIndex: 0,
    },
  },
  {
    id: "F19",
    category: "responsibility",
    pattern: "boundary_check",
    stem: "It's the night before a project is due. Your teacher allows AI only for planning. You want AI to create the whole project because there's no time left. Which statement is most accurate?",
    options: [
      {
        text: "The rule doesn't apply tonight, since it assumed you'd have enough time.",
        feedback: "Running short on time doesn't change the rule or what the project is meant to show you can do.",
      },
      {
        text: "It's fine if you tell your teacher afterward that you ran out of time.",
        feedback: "Being honest is good, but telling the teacher later doesn't make the project your work.",
      },
      {
        text: "It's fine if you read through AI's project and fix anything that looks off.",
        feedback: "Checking AI's work is still not doing the work. The project would be AI's, not yours.",
      },
      {
        text: "The rule still applies: AI can help you plan, but the work must be yours.",
        feedback: "Right. Time pressure is real, but the deadline doesn't change the rules or purpose of the project.",
      },
    ],
    correctIndex: 3,
    concept: "responsibility_under_pressure",
    correction: {
      prompt: "Your essay is due in an hour, and AI isn't allowed for writing it. Does the essay still need to be your own writing?",
      options: ["Yes", "No"],
      correctIndex: 0,
    },
  },
  {
    id: "F20",
    category: "integrated",
    pattern: "best_next_move",
    stem: "Your teacher allows AI learning support. You wrote your own answer, but you're unsure whether your reasoning holds up. What is the best next move?",
    options: [
      {
        text: "Ask AI to write its own answer, then keep the best parts of both.",
        feedback: "Mixing in AI's answer replaces some of the reasoning you're meant to show.",
      },
      {
        text: "Ask AI if your reasoning is right, and submit your answer if AI says yes.",
        feedback: "AI's yes isn't a reliable check, and the final call on your answer is still yours.",
      },
      {
        text: "Ask AI to point out a weak step, then fix it and check facts yourself.",
        feedback: "Right. AI gives feedback, while you do the revising, checking, and deciding.",
      },
      {
        text: "Ask AI to improve your answer, then read it to be sure you agree.",
        feedback: "Agreeing with AI's improved version isn't the same as doing the improving yourself.",
      },
    ],
    correctIndex: 2,
    concept: "integrated_judgment",
    correction: {
      prompt: "AI points out a gap in your science explanation. Who should decide how to fix it?",
      options: ["You", "AI"],
      correctIndex: 0,
    },
  },
];
