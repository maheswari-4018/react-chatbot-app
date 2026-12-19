import { RobotAvatar } from './Avatars';

export function Header({ theme, onToggleTheme, onClearChat, messageCount }) {
  return (
    <header className="chat-header">
      <div className="header-brand">
        <RobotAvatar />
        <div className="header-info">
          <h1 className="header-title">React Chatbot</h1>
          <span className="header-status">
            <span className="status-dot" />
            Online • {messageCount} {messageCount === 1 ? 'message' : 'messages'}
          </span>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="icon-button"
          onClick={onToggleTheme}
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <button
          type="button"
          className="clear-button"
          onClick={onClearChat}
          disabled={messageCount === 0}
          title="Clear conversation"
        >
          Clear
        </button>
      </div>
    </header>
  );
}
