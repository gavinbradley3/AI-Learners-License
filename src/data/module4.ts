import type { ModuleContent } from "../types";

export const module4: ModuleContent = {
  id: "module4",
  title: "Know the Boundaries",
  goalSummary: "permission/privacy/responsibility",
  targetTime: "5–6 min",
  screens: [
    {
      type: "info",
      id: "M4-1",
      heading: "“But AI can do it.”",
      blocks: [
        "So can a calculator. So can a search engine.",
        "That does not mean every tool is allowed for every task. School assignments are designed to practise different skills.",
        { quote: "The teacher decides what tools are allowed for a particular task." },
      ],
      sections: [
        {
          heading: "Permission can have limits",
          blocks: [
            "Teacher might say:",
            { quote: "AI is allowed for studying, but not during the test." },
            "or",
            { quote: "AI can give feedback on your draft, but it cannot rewrite it." },
            "or",
            { quote: "Do not use AI for this assignment." },
            "Do not turn:",
            { quote: "AI is allowed for this part" },
            "into:",
            { quote: "AI is allowed for everything." },
          ],
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M4-3",
      heading: "Permission scenario",
      context: [
        {
          quote:
            "AI may be used to help plan the order of your presentation slides. The research and writing must be your own.",
        },
      ],
      prompt: "Which use of AI fits this permission?",
      options: [
        {
          label: "AI finds facts for each slide, and you write the text",
          feedback: "Finding the facts is the research, and the research was supposed to stay yours.",
        },
        {
          label: "AI writes slide text from your notes, and you edit it",
          feedback: "Editing AI's text is not the same as writing it. The writing was supposed to stay yours.",
        },
        {
          label: "AI suggests an order for the ideas you already wrote down",
          feedback: "Right. Putting ideas you already wrote into order is the planning help your teacher allowed.",
        },
        {
          label: "AI adds a few key points to fill gaps in your outline",
          feedback: "Adding points is creating content, not ordering it. That goes past planning the slide order.",
        },
      ],
      correctIndex: 2,
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M4-4",
      heading: "Privacy",
      blocks: ["Do not enter things like:"],
      bulletGroups: [
        {
          items: [
            "passwords",
            "home address",
            "phone number",
            "private information about another student",
            "private school information",
            "someone else's personal photos or work without permission",
          ],
        },
      ],
      note: "If it is private, personal, or not yours to share, do not paste it into AI.",
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M4-5",
      heading: "Friend scenario",
      context: [
        "A friend sends you a personal message about a family problem.",
        "You want AI to tell you what advice to give.",
      ],
      prompt: "Should you paste your friend's whole message into AI?",
      options: [
        {
          label: "Yes",
          feedback: "The message belongs to your friend too. Ask a general question without exposing their private details.",
        },
        {
          label: "No",
          feedback:
            "Your friend's private message is not yours to share with an AI tool. You could ask a general question without including names or private details.",
        },
      ],
      correctIndex: 1,
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M4-6",
      heading: "AI said it. You submitted it.",
      blocks: ["Who is responsible?", { quote: "You are." }, "If AI gives you:"],
      bulletGroups: [
        { items: ["a false fact", "a fake source", "inappropriate wording", "something that breaks the assignment rules"] },
      ],
      note: "“I got it from AI” does not remove your responsibility.",
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M4-7",
      heading: "Full 5-Check",
      bulletGroups: [
        {
          items: [
            "Allowed? Is AI allowed here?",
            "Goal? What am I supposed to learn?",
            "Still me? Am I doing that thinking?",
            "Check it? Does the information need confirmation?",
            "Private? Am I sharing something I shouldn't?",
          ],
        },
      ],
      note: "If you cannot answer the first one: Ask your teacher.",
      continueLabel: "Continue",
    },
    {
      type: "deck",
      id: "M4-8",
      heading: "Boundary practice",
      items: [
        {
          id: "M4-8-1",
          prompt:
            "Teacher says AI is allowed to explain difficult vocabulary. Student asks AI to write the assignment conclusion.",
          choiceLabels: ["Outside the boundary", "Inside the boundary"],
          correctIndex: 0,
          feedback: "Permission for one specific use (vocabulary) isn't permission for every use. Writing the conclusion goes beyond it.",
        },
        {
          id: "M4-8-2",
          prompt:
            "Student removes names and asks: “What are some respectful ways to support a friend who is having a difficult week?”",
          choiceLabels: ["Safer use", "Risky use"],
          correctIndex: 0,
          feedback: "A general question with no identifying details can avoid exposing someone else's private situation.",
        },
        {
          id: "M4-8-3",
          prompt: "AI provides a false fact that the student submits without reading.",
          choiceLabels: ["Student is still responsible", "AI is responsible"],
          correctIndex: 0,
          feedback: "You are responsible for what you submit under your name, whether or not you read it first.",
        },
        {
          id: "M4-8-4",
          prompt: "Teacher instructions do not mention AI. Student wants AI to generate ideas.",
          choiceLabels: ["Ask first", "Go ahead"],
          correctIndex: 0,
          feedback: "Not being banned isn't the same as being allowed. When permission is unclear, ask instead of guessing.",
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "takeaway",
      id: "M4-takeaway",
      quote: "You are responsible for how you use AI, what you share with it, and what you submit.",
      continueLabel: "Module Challenge",
    },
  ],
  quizBank: [
    {
      id: "M4-Q1",
      moduleId: "module4",
      pattern: "boundary_check",
      stem: "Which plan fits these instructions?",
      context: [
        "Your teacher says:",
        { quote: "You may use AI to study for this unit. The take-home assignment must be done without AI." },
      ],
      options: [
        {
          text: "Ask AI to explain the assignment questions you are stuck on",
          feedback: "Explaining the assignment's own questions is using AI on the assignment, which this teacher ruled out.",
        },
        {
          text: "Use AI on the assignment, since you are short on time this week",
          feedback: "Being busy does not change what the assignment is checking or what the teacher allowed.",
        },
        {
          text: "Do the assignment yourself, then have AI check your answers",
          feedback: "Checking answers is still AI help on the assignment. The permission covered studying only.",
        },
        {
          text: "Have AI quiz you on the unit before you start the assignment",
          feedback: "Permission for studying does not stretch to the assignment. Use AI where it was allowed.",
        },
      ],
      correctIndex: 3,
      concept: "permission_boundary",
      correction: {
        prompt: "Your teacher lets you use AI to make flashcards before a test, but not during the test. Halfway through the test, can you ask AI one quick question?",
        options: ["Yes, one quick question is small", "No, the test was not included"],
        correctIndex: 1,
      },
    },
    {
      id: "M4-Q2",
      moduleId: "module4",
      pattern: "need_more_info",
      stem: "The instructions for a poetry assignment list the steps but do not mention AI. You would like AI to suggest topic ideas. What is the best move?",
      options: [
        {
          text: "Check with your teacher before using AI for topic ideas",
          feedback: "When the instructions do not say, asking is the only way to know what this task allows.",
        },
        {
          text: "Go ahead, since choosing a topic is not the part being marked",
          feedback: "You are guessing what the assignment checks. Topic choice may be part of what your teacher wants to see.",
        },
        {
          text: "Use it, since the instructions do not ban AI outright",
          feedback: "Not being banned is not the same as being allowed. The instructions are silent, not permissive.",
        },
        {
          text: "Get topic ideas from AI but write every line of the poem yourself",
          feedback: "Writing it yourself is good, but it does not answer whether AI ideas were allowed in the first place.",
        },
      ],
      correctIndex: 0,
      concept: "permission_clarification",
      correction: {
        prompt: "A science lab sheet says nothing about AI. A classmate says AI was fine on the last lab, so it must be fine on this one. What should you do?",
        options: ["Go with it, since labs in one class are alike", "Ask about this lab before using AI"],
        correctIndex: 1,
      },
    },
    {
      id: "M4-Q3",
      moduleId: "module4",
      pattern: "compare",
      stem: "You are asking AI for help with a project about getting around your community. Which detail should you leave out of your request?",
      options: [
        {
          text: "Your project topic, so AI can suggest questions to explore",
          feedback: "Your project topic is general. It does not identify you or anyone else.",
        },
        {
          text: "Your grade level, so AI explains things at the right level",
          feedback: "A grade level is general and does not identify you. It can help AI pitch its explanation.",
        },
        {
          text: "Your home address, so AI can map a walking route to school",
          feedback: "A home address is private and can point straight to you. Use a nearby public place instead.",
        },
        {
          text: "Your own draft paragraph, so AI can point out unclear parts",
          feedback: "Your own draft is yours to share, as long as your teacher allows AI feedback on it.",
        },
      ],
      correctIndex: 2,
      concept: "privacy",
      correction: {
        prompt: "For a class poster, you want AI to design a “contact me” box. What should you type in for the phone number?",
        options: ["My real phone number", "A made-up placeholder number"],
        correctIndex: 1,
      },
    },
    {
      id: "M4-Q4",
      moduleId: "module4",
      pattern: "best_next_move",
      stem: "A classmate posted a photo from their birthday party in a private group chat. You want AI to turn it into a cartoon for a class slideshow. What should you do?",
      options: [
        {
          text: "Go ahead, since the AI tool says photos are kept private",
          feedback: "Even if the tool keeps it private, you would still be sharing someone else's photo without asking.",
        },
        {
          text: "Ask the classmate first and skip it if they say no",
          feedback: "Other people's photos and work are theirs. You need their permission before you share them.",
        },
        {
          text: "Use it, since they already shared it with the group",
          feedback: "Sharing with a small group is not permission for you to share it anywhere else.",
        },
        {
          text: "Upload it, but delete the AI chat once you are finished",
          feedback: "Deleting the chat afterward does not undo sharing the photo without permission.",
        },
      ],
      correctIndex: 1,
      concept: "others_privacy",
      correction: {
        prompt: "A teammate sends you a video of their dance routine. Can you upload it to an AI app to make a remix for the team page?",
        options: ["Yes, since they sent it to me", "Not without their OK first"],
        correctIndex: 1,
      },
    },
    {
      id: "M4-Q5",
      moduleId: "module4",
      pattern: "find_the_problem",
      stem: "Your teacher allowed AI to help explain a science topic. AI gave you a wrong fact, and you put it in your report without checking. Who is responsible for the error?",
      options: [
        {
          text: "The AI company, since its tool gave the wrong fact",
          feedback: "The tool made the error, but it did not hand in the report. You did.",
        },
        {
          text: "Your teacher, since they allowed AI on this report",
          feedback: "Permission to use AI does not move responsibility to the teacher. Checking was still your job.",
        },
        {
          text: "You and the AI equally, since you both played a part",
          feedback: "AI cannot take responsibility for schoolwork. Only the person who submits it can.",
        },
        {
          text: "You, since the report was handed in under your name",
          feedback: "You are responsible for reading, checking and understanding the work you submit.",
        },
      ],
      correctIndex: 3,
      concept: "responsibility",
      correction: {
        prompt: "You copied a date from a classmate's AI-made study notes into your essay. The date was wrong. Who needs to fix it?",
        options: ["You, since it is your essay", "Your classmate, since it was in their notes"],
        correctIndex: 0,
      },
    },
    {
      id: "M4-Q6",
      moduleId: "module4",
      pattern: "boundary_check",
      stem: "Your teacher says AI may point out spelling mistakes, but any changes to your writing must be made by you. Which request fits?",
      options: [
        {
          text: "“Show me which words are misspelled and leave the text as is.”",
          feedback: "This uses only the permission given: AI points out the mistakes, and you make the changes.",
        },
        {
          text: "“Fix my spelling and smooth out any awkward sentences.”",
          feedback: "Smoothing sentences is rewriting, which goes past pointing out spelling.",
        },
        {
          text: "“Fix my spelling and grammar, but leave my ideas alone.”",
          feedback: "Even small fixes are changes to your writing. The teacher wanted those changes made by you.",
        },
        {
          text: "“Rewrite only the sentences that have spelling mistakes.”",
          feedback: "Limiting the rewrite to some sentences is still AI changing your writing.",
        },
      ],
      correctIndex: 0,
      concept: "limited_permission",
      correction: {
        prompt: "Your teacher allows AI to suggest a title for your story, but the story itself must be yours. Can you ask AI to write your opening line too?",
        options: ["Yes, it is only one line", "No, the opening is part of the story"],
        correctIndex: 1,
      },
    },
    {
      id: "M4-Q7",
      moduleId: "module4",
      pattern: "compare",
      stem: "A friend tells you they are stressed about a family move and asks you to keep it between you. You want ideas for how to support them. Which request best protects your friend?",
      options: [
        {
          text: "Paste their message but swap in a made-up name",
          feedback: "A new name does not hide the rest. Their own words and details are still theirs to share.",
        },
        {
          text: "Paste only the part of their message about the move",
          feedback: "A shorter piece is still your friend's private message, shared without asking.",
        },
        {
          text: "Ask how to support a friend who is facing a big change",
          feedback: "A general question can get useful ideas without exposing another person's private details.",
        },
        {
          text: "Share the details, since AI is not a person your friend knows",
          feedback: "It does not matter who reads it. Your friend asked you to keep it private.",
        },
      ],
      correctIndex: 2,
      concept: "privacy_preserving_question",
      correction: {
        prompt: "You want AI tips for helping a cousin who feels left out at school. Which request keeps your cousin's privacy?",
        options: ["“How can I help someone who feels left out?”", "“Here is what my cousin texted me about it…”"],
        correctIndex: 0,
      },
    },
    {
      id: "M4-Q8",
      moduleId: "module4",
      pattern: "compare",
      stem: "Ms. Okafor allows AI for brainstorming on a persuasive essay. Mr. Lind does not allow AI on his persuasive essay, because it assesses how you come up with arguments. Which statement best explains this?",
      options: [
        {
          text: "One of the two teachers must be wrong about how AI works",
          feedback: "Both rules can be right. Each one fits what that teacher's task is trying to assess.",
        },
        {
          text: "AI fits some tasks and not others, depending on the goal",
          feedback: "Whether AI fits depends on the task, the learning goal and the teacher's instructions.",
        },
        {
          text: "Ms. Okafor's rule should also apply in Mr. Lind's class",
          feedback: "Permission from one teacher does not carry over to another teacher's task.",
        },
        {
          text: "The stricter rule should apply to both classes to be fair",
          feedback: "Rules do not need to match to be fair. They match each task's purpose.",
        },
      ],
      correctIndex: 1,
      concept: "overall_judgment",
      correction: {
        prompt: "Using AI to check your math answers is allowed on practice homework. Could it be off-limits on a math quiz?",
        options: ["Yes, the quiz has a different purpose", "No, it was already allowed on homework"],
        correctIndex: 0,
      },
    },
  ],
  review: {
    heading: "Know the boundaries",
    bulletGroups: [
      {
        items: [
          "Allowed? What did my teacher say?",
          "Private? Am I sharing anything personal or not mine to share?",
          "Responsible? Have I read, understood, and checked what I am submitting?",
        ],
      },
    ],
    blocks: ["When permission is unclear:", { quote: "Ask." }],
    continueLabel: "Try Again",
  },
};
