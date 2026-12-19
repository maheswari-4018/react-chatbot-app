import { useState } from 'react';
import { RobotAvatar, UserAvatar } from './Avatars';

export function ChatMessage({ message, sender, timestamp }) {
  const [copied, setCopied] = useState(false);
  const isUser = sender === 'user';

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className={`chat-message ${isUser ? 'chat-message-user' : 'chat-message-robot'}`}>
      {!isUser && <RobotAvatar />}

      <div className="message-bubble-wrapper">
        <div className="chat-message-text">
          {message}
        </div>
        <div className="message-meta">
          <span className="message-time">{timestamp}</span>
          <button
            type="button"
            className="copy-button"
            onClick={handleCopy}
            title="Copy message"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {isUser && <UserAvatar />}
    </div>
  );
}
