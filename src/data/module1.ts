import type { ModuleContent } from "../types";

export const module1: ModuleContent = {
  id: "module1",
  title: "Where's the Line?",
  goalSummary: "support vs replacement",
  targetTime: "6–7 min",
  screens: [
    {
      type: "choice",
      id: "M1-1",
      heading: "Same tool. Different use.",
      context: [
        "Two students are writing a science explanation.",
        "Ava asks AI:",
        { quote: "Explain convection to me using a simple example." },
        "Noah asks AI:",
        { quote: "Write my convection explanation so I can hand it in." },
        "Both used AI.",
      ],
      prompt: "But did they use it in the same way?",
      options: [
        {
          label: "Basically the same",
          feedback:
            "Not quite. Both students opened an AI tool, but what the AI is doing matters more than the fact that they used it.",
        },
        {
          label: "Definitely different",
          feedback:
            "Right. Ava is using AI to understand the idea. Noah is asking AI to produce the work he is supposed to produce.",
        },
      ],
      correctIndex: 1,
      continueLabel: "See the difference",
    },
    {
      type: "info",
      id: "M1-2",
      heading: "Help or replacement?",
      blocks: [
        "A useful first question is:",
        { quote: "Is AI helping me do the thinking — or doing the thinking for me?" },
      ],
      bulletGroups: [
        {
          heading: "AI can support you by:",
          items: ["explaining", "giving hints", "asking questions", "quizzing you", "giving feedback", "helping you organize a task"],
        },
        {
          heading: "AI can replace your learning by:",
          items: [
            "writing your response",
            "solving the problem you are meant to solve",
            "creating your ideas when idea-making is being assessed",
            "answering questions you are supposed to answer",
          ],
        },
      ],
      continueLabel: "Next",
    },
    {
      type: "info",
      id: "M1-3",
      heading: "Some hard parts are supposed to be hard.",
      blocks: [
        "Learning often includes moments like:",
        { quote: "Wait. I don't get this yet." },
        "That is not automatically a problem. Sometimes your brain needs to work through confusion, remember something, try an idea, or make a mistake — that useful effort is sometimes called productive struggle.",
        { quote: "Working through some difficulty can help you learn." },
        "AI can help when you are stuck. But if AI removes every difficult part, it can also remove the practice you needed.",
      ],
      continueLabel: "Try a situation",
    },
    {
      type: "choice",
      id: "M1-4",
      heading: "Math scenario",
      context: [
        "Your teacher allows AI for homework help but says you must solve each question yourself.",
        "You have started question 7 and got stuck halfway.",
      ],
      prompt: "Which request fits best?",
      options: [
        {
          label: "“Show me the steps for question 7, and I'll write them in my own words.”",
          feedback:
            "Rewording AI's steps still means AI did the solving. Your teacher wants the solving to be yours.",
        },
        {
          label: "“Tell me the answer to question 7 so I can work backwards from it.”",
          feedback: "Working backwards from the answer skips most of the problem-solving you are meant to practise.",
        },
        {
          label: "“Do the next step of question 7, and I'll finish the rest myself.”",
          feedback: "Finishing the rest still leaves AI doing the step you were stuck on, which is the part you most need to practise.",
        },
        {
          label: "“Look at my work on question 7 and tell me what to try next.”",
          feedback: "Exactly. You get a nudge toward the next step, but the problem is still yours to solve.",
        },
      ],
      correctIndex: 3,
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M1-5",
      heading: "Context changes the answer",
      blocks: [
        "Consider brainstorming.",
        "Assignment A:",
        { quote: "You may use AI to brainstorm possible presentation topics." },
        "Using AI to brainstorm is allowed.",
        "Assignment B:",
        {
          quote:
            "Part of your mark is based on creating your own original project idea. Do not use AI to generate ideas.",
        },
        "Same AI action. Different assignment. Different answer.",
        { quote: "The purpose of the task matters." },
      ],
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M1-6",
      heading: "English scenario",
      context: [
        "Teacher says:",
        { quote: "Write your own paragraph first. You may use AI afterward for feedback." },
        "You write the paragraph.",
      ],
      prompt: "What should you ask AI for?",
      options: [
        {
          label: "Ask AI to point out one place where your explanation is hard to follow.",
          feedback: "Yes. AI points out a problem, but you still decide how to fix your writing.",
        },
        {
          label: "Ask AI to rewrite your most confusing sentence so you can see a clearer version.",
          feedback: "Even one rewritten sentence is AI doing the writing. Feedback names the problem and leaves the fix to you.",
        },
        {
          label: "Ask AI to suggest two examples you could paste in to support your point.",
          feedback: "Examples you paste in are content AI created, not feedback on what you wrote.",
        },
        {
          label: "Ask AI to write a model paragraph on your topic to compare with yours.",
          feedback: "A model paragraph is AI writing on your topic. Feedback is about your paragraph, and a model makes it easy to borrow AI's wording.",
        },
      ],
      correctIndex: 0,
      continueLabel: "Continue",
    },
    {
      type: "choice",
      id: "M1-7",
      heading: "“But I changed the words.”",
      context: [
        "Suppose AI writes an entire answer for you.",
        "You replace a lot of the words, move two sentences around, and add one sentence of your own.",
      ],
      prompt: "Did you now do the thinking?",
      options: [
        {
          label: "Yes",
          feedback: "Your edits changed the surface and added a little, but AI still created the main ideas and response.",
        },
        {
          label: "No",
          feedback: "Right. Editing AI's answer is not the same as creating your own answer when that thinking was the point of the task.",
        },
      ],
      correctIndex: 1,
      continueLabel: "Continue",
    },
    {
      type: "deck",
      id: "M1-8",
      heading: "Quick Sort",
      choiceLabels: ["Supports learning", "Probably replaces learning", "Need more information"],
      items: [
        {
          id: "M1-8-1",
          prompt: "“Quiz me on these vocabulary words. One at a time.”",
          correctIndex: 0,
          feedback: "You are still doing the remembering.",
        },
        {
          id: "M1-8-2",
          prompt: "“Write my reading response about why the character changed. I'll read it carefully.”",
          correctIndex: 1,
          feedback: "Reading AI's response closely is not the same as working it out. If the response is supposed to show your understanding, AI is doing that thinking.",
        },
        {
          id: "M1-8-3",
          prompt: "“Give me five possible topics for my project.”",
          correctIndex: 2,
          feedback:
            "This depends on the assignment. Is brainstorming allowed, or is creating the idea part of what you are being assessed on?",
        },
        {
          id: "M1-8-4",
          prompt: "“Here is my paragraph. Tell me one idea that needs more explanation. Don't rewrite it.”",
          correctIndex: 0,
          feedback: "AI gives feedback. You remain the writer.",
        },
        {
          id: "M1-8-5",
          prompt: "“I did the first five math questions. Do the last five for me.”",
          correctIndex: 1,
          feedback: "Doing half the set yourself doesn't change it: AI is doing the other half of the practice instead of you.",
        },
        {
          id: "M1-8-6",
          prompt: "“Explain why my answer to question 4 is wrong, but don't give me the correct answer yet.”",
          correctIndex: 0,
          feedback: "This helps you find your mistake while keeping the next step yours.",
        },
      ],
      continueLabel: "Continue",
    },
    {
      type: "info",
      id: "M1-9",
      heading: "Bring in the 5-Check",
      blocks: ["When the line gets blurry, start with:"],
      bulletGroups: [
        {
          items: [
            "Allowed? Is AI allowed?",
            "Goal? What am I supposed to practise?",
            "Still me? Am I still doing that?",
          ],
        },
      ],
      note: "For this module, those first three checks will solve most situations.",
      continueLabel: "Continue",
    },
    {
      type: "takeaway",
      id: "M1-takeaway",
      quote: "Use AI to support the thinking — not quietly replace the thinking you were supposed to do.",
      continueLabel: "Module Challenge",
    },
  ],
  quizBank: [
    {
      id: "M1-Q1",
      moduleId: "module1",
      pattern: "best_next_move",
      stem:
        "Liam has to explain how a food chain works. His teacher allows AI for learning help but says the explanation must be his own. What should Liam do?",
      options: [
        {
          text: "Ask AI to explain food chains, then write the explanation himself",
          feedback: "AI helps Liam understand the idea, but Liam still creates the assessed explanation.",
        },
        {
          text: "Ask AI for an explanation, then retype all of it in his own words",
          feedback: "Retyping changes the wording, but the explanation and its ideas still came from AI.",
        },
        {
          text: "Write his explanation, then ask AI to fill in the parts he missed",
          feedback: "Starting it himself is good, but the parts AI fills in would be AI's explanation, not his.",
        },
        {
          text: "Ask AI for an explanation, memorize it, then write it from memory",
          feedback: "Remembering AI's explanation is not the same as building his own. He would be repeating AI's thinking.",
        },
      ],
      correctIndex: 0,
      concept: "support_vs_replacement",
      correction: {
        prompt: "Your history response must show your own understanding of why a war began. Which request fits?",
        options: [
          "“Explain the main causes simply, then ask me to explain them back.”",
          "“Write a short response, and I'll add one sentence of my own.”",
        ],
        correctIndex: 0,
      },
    },
    {
      id: "M1-Q2",
      moduleId: "module1",
      pattern: "compare",
      stem:
        "Your teacher allows AI to help you understand math homework, but you must solve the problems yourself. You're stuck on a word problem. Which request fits?",
      options: [
        {
          text: "“Solve this one so I can see how, then I'll do the rest on my own.”",
          feedback: "Seeing how is useful, but AI would be solving the exact problem you were asked to solve.",
        },
        {
          text: "“Ask me what the problem wants me to find, then let me try again.”",
          feedback: "A guiding question gets you unstuck while the solving stays with you.",
        },
        {
          text: "“Give me the final answer so I can check if my working is right.”",
          feedback: "You're stuck, so there is no working to check yet. The answer would remove the problem you are meant to solve.",
        },
        {
          text: "“Set up the equation for me, and I'll do the calculating myself.”",
          feedback: "In a word problem, setting up the equation is the main thinking. The calculating is the easier part.",
        },
      ],
      correctIndex: 1,
      concept: "hint_vs_solution",
      correction: {
        prompt: "You're stuck on a science calculation you must solve yourself. Which request keeps the solving yours?",
        options: ["“Set up the first line for me, and I'll finish it.”", "“Give me one clue about where to start.”"],
        correctIndex: 1,
      },
    },
    {
      id: "M1-Q3",
      moduleId: "module1",
      pattern: "boundary_check",
      stem:
        "Your teacher says: “You may use AI to brainstorm speech topics. The speech itself must be your own work.” Which use stays inside that permission?",
      options: [
        {
          text: "Ask AI for topic ideas, then have it suggest a strong opening line",
          feedback: "Permission to brainstorm topics does not cover the speech itself, and the opening line is part of the speech.",
        },
        {
          text: "Ask AI for topic ideas, then have it list the main points to make",
          feedback: "The main points are the speech's content. That goes past brainstorming a topic.",
        },
        {
          text: "Choose a topic yourself, then have AI brainstorm the speech's arguments",
          feedback: "The permission was for brainstorming topics. Brainstorming the arguments is creating the speech's content.",
        },
        {
          text: "Ask AI for topic ideas, choose one, then start writing your speech",
          feedback: "AI helps with the stage your teacher allowed, and the speech stays your own work.",
        },
      ],
      correctIndex: 3,
      concept: "permission_context",
      correction: {
        prompt: "Your teacher allows AI to check your report for spelling mistakes. Does that also cover asking AI to write your conclusion?",
        options: ["Yes", "No"],
        correctIndex: 1,
      },
    },
    {
      id: "M1-Q4",
      moduleId: "module1",
      pattern: "best_next_move",
      stem:
        "Your teacher says: “Your project idea must be your own. Creating it is part of your mark, so don't use AI for ideas.” You're stuck. What's the best move?",
      options: [
        {
          text: "Ask AI for twenty ideas, then pick the one you like best",
          feedback: "Choosing from AI's list still lets AI do the idea generation that is being marked.",
        },
        {
          text: "Ask AI for one idea, then change it until it feels like yours",
          feedback: "Changing AI's idea starts from AI's thinking. The teacher is marking where the idea comes from.",
        },
        {
          text: "List things you care about and build an idea from one of them",
          feedback: "This keeps the idea-making with you, which is the skill being assessed here.",
        },
        {
          text: "Ask AI what kinds of projects usually score well, then pick one",
          feedback: "A list of project types from AI is still AI supplying the ideas your teacher wants from you.",
        },
      ],
      correctIndex: 2,
      concept: "assessed_skill",
      correction: {
        prompt: "Your class is being marked on creating your own poem title. Is it fine to have AI suggest titles if you choose the final one?",
        options: ["Yes", "No"],
        correctIndex: 1,
      },
    },
    {
      id: "M1-Q5",
      moduleId: "module1",
      pattern: "compare",
      stem:
        "Sofia's teacher allows AI feedback on her first draft, but every change to the paragraph must be written by Sofia. Which request fits?",
      options: [
        {
          text: "“Rewrite my hardest sentence so I can see a clearer way to say it.”",
          feedback: "A rewritten sentence is AI's writing. Sofia could easily copy it instead of writing her own fix.",
        },
        {
          text: "“Which sentence in my paragraph is hardest to follow, and why?”",
          feedback: "The AI identifies a problem. Sofia still decides what to change and writes the change herself.",
        },
        {
          text: "“Add a transition between my second and third sentences.”",
          feedback: "Even a short transition is a change AI would be writing into her paragraph.",
        },
        {
          text: "“Suggest three better words I could swap into my opening line.”",
          feedback: "Swapping in AI's words means the change came from AI. Feedback would say what's weak, not supply new words.",
        },
      ],
      correctIndex: 1,
      concept: "feedback_vs_rewriting",
      correction: {
        prompt: "Jay's teacher allows AI feedback, but the revising must be his. Which request fits?",
        options: ["“Write a stronger final sentence for my paragraph.”", "“Does my final sentence connect back to my main point?”"],
        correctIndex: 1,
      },
    },
    {
      id: "M1-Q6",
      moduleId: "module1",
      pattern: "find_the_problem",
      stem:
        "Maya asks AI for the answer the moment a homework question looks hard, before trying anything. The answers are all correct. What is the main problem for her learning?",
      options: [
        {
          text: "AI's answers can be wrong, so some of her homework may have mistakes",
          feedback: "That's a real concern about AI, but here the answers were correct. The learning problem is the practice she skipped.",
        },
        {
          text: "She finishes so fast that she isn't spending enough time on homework",
          feedback: "Time spent is not the issue. Even a fast student learns by working through the hard part.",
        },
        {
          text: "Her teacher may notice the answers don't sound like her own work",
          feedback: "Getting noticed is a different worry. The question is what Maya loses even if nobody notices.",
        },
        {
          text: "She skips working through the problem, which is the practice she needs",
          feedback: "Working through some difficulty is how understanding gets built. Skipping it removes the practice.",
        },
      ],
      correctIndex: 3,
      concept: "productive_struggle",
      correction: {
        prompt: "Leo has tried a hard question for two minutes and feels stuck. What's the better next move?",
        options: ["Ask AI to walk him through the full solution now", "Try one more approach, then ask for a hint if needed"],
        correctIndex: 1,
      },
    },
    {
      id: "M1-Q7",
      moduleId: "module1",
      pattern: "find_the_problem",
      stem:
        "Ethan asks AI to write his reading response, then rewrites every sentence in his own words. The response is meant to show his understanding. What's the problem?",
      options: [
        {
          text: "The ideas and reasoning in it still came from AI, not from Ethan",
          feedback: "Changing the wording does not change who produced the main thinking.",
        },
        {
          text: "His sentences may still be too close to the AI's original wording",
          feedback: "The issue is not how close the words are. Even with all-new wording, the understanding came from AI.",
        },
        {
          text: "He needed to tell his teacher that AI helped with the response",
          feedback: "Being open about AI use matters, but a note would not make the understanding his.",
        },
        {
          text: "Nothing, since rewriting every sentence took him real effort",
          feedback: "Rewording takes effort, but it is not the effort the task was asking for: understanding the reading.",
        },
      ],
      correctIndex: 0,
      concept: "superficial_rewriting",
      correction: {
        prompt: "Priya's science answer must show her own thinking. AI writes it, and she changes it to sound like her. Whose thinking does it show?",
        options: ["Mostly Priya's", "Mostly AI's"],
        correctIndex: 1,
      },
    },
    {
      id: "M1-Q8",
      moduleId: "module1",
      pattern: "need_more_info",
      stem:
        "You'd like AI's help on a history assignment, but your history teacher hasn't said whether AI is allowed on it. What's the best move?",
      options: [
        {
          text: "Use it, because the AI site isn't blocked on your school Chromebook",
          feedback: "A site being unblocked is not the same as your teacher allowing it for this assignment.",
        },
        {
          text: "Use it, because your science teacher allowed AI on a similar task",
          feedback: "Permission from one teacher or task does not carry over to another. Rules can differ.",
        },
        {
          text: "Ask your history teacher whether AI is allowed, and for what",
          feedback: "When permission is unclear, asking prevents you from guessing wrong in either direction.",
        },
        {
          text: "See whether classmates are using it on theirs, then do the same",
          feedback: "What classmates do doesn't tell you what your teacher allows. They may be guessing too.",
        },
      ],
      correctIndex: 2,
      concept: "permission_clarification",
      correction: {
        prompt: "A classmate says your teacher allows AI on the poster project, but you didn't hear it yourself. What should you do?",
        options: ["Check with your teacher first", "Go ahead, since your classmate heard it"],
        correctIndex: 0,
      },
    },
  ],
  review: {
    heading: "The line in 60 seconds",
    bulletGroups: [
      { heading: "AI can support your thinking:", items: ["explain", "hint", "quiz", "question", "give feedback"] },
      {
        heading: "AI can also replace thinking you were supposed to do:",
        items: ["write", "answer", "solve", "create assessed ideas"],
      },
    ],
    blocks: [
      "Ask:",
      { quote: "What am I supposed to practise — and am I still doing it?" },
      "Remember:",
      { quote: "A tool that is allowed on one assignment may not be allowed on another." },
    ],
    continueLabel: "Try Again",
  },
};
