# React Chatbot Application

A modular, responsive AI Chatbot web application built with **React**, **JavaScript (ES6+)**, **HTML5**, and **CSS3** (powered by **Vite**).

## Features

- **Component-Based Architecture**: Clean separation of concerns (`Header`, `ChatMessages`, `ChatMessage`, `ChatInput`, `Avatars`).
- **Custom NLP Response Engine**: Handles greetings, live date/time, safe arithmetic evaluation, coin flips, dice rolls, developer jokes, and React tips.
- **Persistent Chat History**: Automatically saves and restores conversation history and theme preference using `localStorage`.
- **Dark & Light Mode**: CSS custom properties (`[data-theme="dark"]`) for instant theme switching.
- **UX Enhancements**: Auto-scrolling message list (`useRef` + `useEffect`), animated typing indicator, Enter-to-send form handling, copy-to-clipboard on messages, and quick-prompt chips.

## Tech Stack

- React 19 (Hooks: `useState`, `useEffect`, `useRef`)
- Vite
- HTML5 & CSS3 (Flexbox, CSS Variables, Responsive Media Queries)
- JavaScript (ES6+)

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
