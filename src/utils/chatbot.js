const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs!",
  "Why did the React developer stay calm? Because they knew how to manage their state.",
  "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'",
  "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
  "Why was the JavaScript developer sad? Because they didn't Node how to Express themselves.",
  "Why do Java developers wear glasses? Because they don't C#."
];

const REACT_TIPS = [
  "Keep components small and single-purpose—it makes testing and reuse effortless.",
  "Always provide stable, unique `key` props when rendering lists in React.",
  "Use `useEffect` cleanup functions to prevent memory leaks from timers or subscriptions.",
  "Lift state up only as high as needed to share it between sibling components.",
  "Custom hooks let you extract and reuse stateful logic across multiple components.",
  "Prefer controlled inputs (`value` + `onChange`) for predictable form state."
];

const QUOTES = [
  "\"Code is like humor. When you have to explain it, it's bad.\" — Cory House",
  "\"First, solve the problem. Then, write the code.\" — John Johnson",
  "\"Simplicity is the soul of efficiency.\" — Austin Freeman",
  "\"Make it work, make it right, make it fast.\" — Kent Beck",
  "\"Any fool can write code that a computer can understand. Good programmers write code that humans can understand.\" — Martin Fowler"
];

const FUN_FACTS = [
  "The first computer bug was an actual moth found trapped in a Harvard Mark II computer in 1947.",
  "JavaScript was created in just 10 days by Brendan Eich in 1995.",
  "React was originally developed by Jordan Walke at Facebook and open-sourced in 2013.",
  "The first website ever created (info.cern.ch) went live on August 6, 1991.",
  "CSS stands for Cascading Style Sheets, and it was first proposed in 1994 by Håkon Wium Lie."
];

const RIDDLES = [
  "Riddle: What has keys but can't open locks? — A keyboard!",
  "Riddle: I speak without a mouth and hear without ears. What am I? — An echo!",
  "Riddle: What gets wetter the more it dries? — A towel!",
  "Riddle: What has to be broken before you can use it? — An egg!"
];

const QA_KNOWLEDGE_BASE = [
  {
    patterns: [/\b(what is react|explain react|about react)\b/],
    answer: "React is a JavaScript library for building fast, interactive user interfaces using reusable, component-based architecture and a Virtual DOM."
  },
  {
    patterns: [/\b(what is jsx|jsx)\b/],
    answer: "JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup directly inside React components."
  },
  {
    patterns: [/\b(usestate|what is state|props vs state|state vs props)\b/],
    answer: "In React, `props` are read-only data passed from parent to child, while `state` (`useState`) is mutable data managed inside a component that triggers re-renders when updated."
  },
  {
    patterns: [/\b(useeffect|side effect)\b/],
    answer: "`useEffect` is a React Hook for running side effects—like syncing with `localStorage`, fetching data, or setting timers—after a component renders."
  },
  {
    patterns: [/\b(useref)\b/],
    answer: "`useRef` returns a mutable ref object whose `.current` property persists across renders without triggering a re-render—great for DOM access like auto-scrolling!"
  },
  {
    patterns: [/\b(virtual dom|vdom)\b/],
    answer: "The Virtual DOM is a lightweight in-memory representation of the real DOM. React diffs changes against it and updates only the parts of the real DOM that actually changed."
  },
  {
    patterns: [/\b(what is html|html)\b/],
    answer: "HTML (HyperText Markup Language) is the standard markup language used to structure content on the web."
  },
  {
    patterns: [/\b(what is css|css)\b/],
    answer: "CSS (Cascading Style Sheets) controls the visual presentation, layout (Flexbox/Grid), colors, and responsiveness of web pages."
  },
  {
    patterns: [/\b(what is javascript|javascript|js)\b/],
    answer: "JavaScript is the programming language of the web that adds interactivity, logic, and dynamic behavior to websites."
  },
  {
    patterns: [/\b(what is an api|what is api|rest api|api)\b/],
    answer: "An API (Application Programming Interface) is a set of rules that allows different software applications to communicate and exchange data."
  },
  {
    patterns: [/\b(what is json|json)\b/],
    answer: "JSON (JavaScript Object Notation) is a lightweight, human-readable data format commonly used to store and exchange data between clients and servers."
  },
  {
    patterns: [/\b(localstorage|local storage)\b/],
    answer: "`localStorage` is a browser Web Storage API that saves key-value string data locally so it persists even after refreshing or closing the tab."
  },
  {
    patterns: [/\b(what is git|git)\b/],
    answer: "Git is a distributed version control system that tracks code changes, supports branching, and helps developers collaborate."
  },
  {
    patterns: [/\b(tech stack|built with|how were you made|technologies)\b/],
    answer: "I'm built with React 19 (Hooks: useState, useEffect, useRef), JavaScript (ES6+), HTML5, CSS3 (Flexbox & CSS Variables), and Vite."
  }
];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function evaluateMath(text) {
  const cleaned = text
    .toLowerCase()
    .replace(/what is|calculate|solve|compute|equals|\?/g, '')
    .trim();

  if (!/^[0-9+\-*/().\s]+$/.test(cleaned) || !/[0-9]/.test(cleaned)) {
    return null;
  }

  try {
    // Safe arithmetic evaluation without arbitrary code execution
    const result = Function(`"use strict"; return (${cleaned})`)();
    if (typeof result === 'number' && Number.isFinite(result)) {
      return `${cleaned} = ${Number.isInteger(result) ? result : result.toFixed(4).replace(/\.?0+$/, '')}`;
    }
  } catch {
    return null;
  }
  return null;
}

export function getChatbotResponse(rawInput) {
  const input = rawInput.trim().toLowerCase();

  if (!input) {
    return "Please type a message so I can help you!";
  }

  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/.test(input)) {
    return "Hello! I'm your React Assistant. Ask me about React/web dev, today's date or time, math calculations, quotes, fun facts, riddles, jokes, or type 'help'!";
  }

  if (/\b(how are you|how's it going|how are u)\b/.test(input)) {
    return "I'm doing great and running smoothly in React! How can I help you today?";
  }

  if (/\b(help|what can you do|commands|features)\b/.test(input)) {
    return [
      "Here's what I can do:",
      "• Date & Time: 'What is today's date?' or 'What time is it?'",
      "• Math: 'Calculate 24 * 7' or '150 / 4'",
      "• Web & React Q&A: 'What is React?', 'Props vs State', 'What is an API?', 'What is JSX?'",
      "• Fun: 'Flip a coin', 'Roll a dice', 'Random number', 'Tell me a joke', 'Fun fact', 'Riddle', 'Quote'",
      "• Dev Tips: 'Give me a React tip'"
    ].join('\n');
  }

  if (/\b(who are you|your name|what are you)\b/.test(input)) {
    return "I'm a modular React Chatbot built with React Hooks, LocalStorage persistence, and a custom JavaScript Q&A engine.";
  }

  // Check Web Dev & CS Knowledge Base
  for (const entry of QA_KNOWLEDGE_BASE) {
    if (entry.patterns.some((pattern) => pattern.test(input))) {
      return entry.answer;
    }
  }

  if (/\b(date|today|day)\b/.test(input)) {
    const now = new Date();
    return `Today is ${now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}.`;
  }

  if (/\b(time|clock)\b/.test(input)) {
    const now = new Date();
    return `The current time is ${now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })}.`;
  }

  if (/\b(flip a coin|coin flip|heads or tails|toss)\b/.test(input)) {
    const result = Math.random() < 0.5 ? 'Heads' : 'Tails';
    return `🪙 You flipped: ${result}!`;
  }

  if (/\b(roll a dice|roll dice|dice|roll)\b/.test(input)) {
    const roll = Math.floor(Math.random() * 6) + 1;
    return `🎲 You rolled a ${roll}!`;
  }

  if (/\b(random number|pick a number)\b/.test(input)) {
    const num = Math.floor(Math.random() * 100) + 1;
    return `🔢 Your random number (1–100) is: ${num}`;
  }

  if (/\b(joke|funny|laugh)\b/.test(input)) {
    return pickRandom(JOKES);
  }

  if (/\b(quote|inspire|motivation|motivational)\b/.test(input)) {
    return `✨ ${pickRandom(QUOTES)}`;
  }

  if (/\b(fact|fun fact|trivia)\b/.test(input)) {
    return `🧠 Fun Fact: ${pickRandom(FUN_FACTS)}`;
  }

  if (/\b(riddle|puzzle)\b/.test(input)) {
    return `🧩 ${pickRandom(RIDDLES)}`;
  }

  if (/\b(react tip|tip|advice)\b/.test(input)) {
    return `💡 React Tip: ${pickRandom(REACT_TIPS)}`;
  }

  if (/\b(bored|entertain me)\b/.test(input)) {
    return "Feeling bored? Try asking me for a 'riddle', a 'fun fact', 'flip a coin', or 'tell me a joke'!";
  }

  if (/\b(thank|thanks|thx)\b/.test(input)) {
    return "You're welcome! Let me know if there's anything else I can help with.";
  }

  if (/\b(bye|goodbye|see ya|exit|good night)\b/.test(input)) {
    return "Goodbye! Feel free to come back anytime.";
  }

  const mathAnswer = evaluateMath(input);
  if (mathAnswer) {
    return `🧮 ${mathAnswer}`;
  }

  return "Sorry, I didn't quite understand that. Currently, I only know how to answer React & web dev questions, get today's date or time, solve math equations, flip a coin, roll a dice, pick a random number, or share jokes, quotes, fun facts, and riddles. Type 'help' or let me know how I can help!";
}

export const QUICK_PROMPTS = [
  "What is React?",
  "What is today's date?",
  "Tell me a joke",
  "Fun fact",
  "25 * 14"
];
