import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { ChatMessages } from './components/ChatMessages';
import { ChatInput } from './components/ChatInput';
import { getChatbotResponse, QUICK_PROMPTS } from './utils/chatbot';

const STORAGE_KEY = 'react-chatbot-messages';
const THEME_KEY = 'react-chatbot-theme';

function formatTime(date = new Date()) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

const INITIAL_MESSAGES = [
  {
    id: 'welcome-1',
    message: 'Hello! I am your React Chatbot. Ask me for the date, time, math calculations, a coin flip, a joke, or a React tip!',
    sender: 'robot',
    timestamp: formatTime()
  }
];

export default function App() {
  const [chatMessages, setChatMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
    } catch {
      return INITIAL_MESSAGES;
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'light';
    } catch {
      return 'light';
    }
  });

  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chatMessages));
    } catch {
      // Ignore storage quota errors
    }
  }, [chatMessages]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  function handleSendMessage(text) {
    const userMessage = {
      id: crypto.randomUUID(),
      message: text,
      sender: 'user',
      timestamp: formatTime()
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const replyText = getChatbotResponse(text);
      const robotMessage = {
        id: crypto.randomUUID(),
        message: replyText,
        sender: 'robot',
        timestamp: formatTime()
      };
      setChatMessages((prev) => [...prev, robotMessage]);
      setIsTyping(false);
    }, 450);
  }

  function handleClearChat() {
    setChatMessages([]);
    setIsTyping(false);
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <div className="page-wrapper">
      <div className="app-container">
        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onClearChat={handleClearChat}
          messageCount={chatMessages.length}
        />
        <ChatMessages
          chatMessages={chatMessages}
          isTyping={isTyping}
          onQuickPrompt={handleSendMessage}
          quickPrompts={QUICK_PROMPTS}
        />
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isTyping}
        />
      </div>
    </div>
  );
}
