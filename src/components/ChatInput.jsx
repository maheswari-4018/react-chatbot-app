import { useState } from 'react';

export function ChatInput({ onSendMessage, disabled }) {
  const [inputText, setInputText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || disabled) return;

    onSendMessage(trimmed);
    setInputText('');
  }

  return (
    <form className="chat-input-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Send a message to Chatbot..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        className="chat-input"
        aria-label="Chat message input"
      />
      <button
        type="submit"
        className="send-button"
        disabled={!inputText.trim() || disabled}
      >
        Send
      </button>
    </form>
  );
}
