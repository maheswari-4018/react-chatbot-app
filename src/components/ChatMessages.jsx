import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import { RobotAvatar } from './Avatars';

export function ChatMessages({ chatMessages, isTyping, onQuickPrompt, quickPrompts }) {
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const container = chatMessagesRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [chatMessages, isTyping]);

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.length === 0 ? (
        <div className="empty-state">
          <RobotAvatar />
          <h2>How can I help you today?</h2>
          <p>Try asking a question or pick one of the suggestions below.</p>
          <div className="quick-prompts">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="quick-prompt-chip"
                onClick={() => onQuickPrompt(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        chatMessages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg.message}
            sender={msg.sender}
            timestamp={msg.timestamp}
          />
        ))
      )}

      {isTyping && (
        <div className="chat-message chat-message-robot">
          <RobotAvatar />
          <div className="chat-message-text typing-indicator" aria-label="Chatbot is typing">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </div>
  );
}
