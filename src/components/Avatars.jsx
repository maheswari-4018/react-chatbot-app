export function RobotAvatar() {
  return (
    <div className="avatar avatar-robot" aria-label="Chatbot avatar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="16" height="12" rx="3" />
        <path d="M12 4v4" />
        <circle cx="12" cy="3" r="1" />
        <circle cx="9" cy="13.5" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="15" cy="13.5" r="1.2" fill="currentColor" stroke="none" />
        <path d="M9 17h6" />
      </svg>
    </div>
  );
}

export function UserAvatar() {
  return (
    <div className="avatar avatar-user" aria-label="User avatar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6" />
      </svg>
    </div>
  );
}
