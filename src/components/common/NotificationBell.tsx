import React from 'react';

interface NotificationBellProps {
  count?: number;
  onClick?: () => void;
}

const NotificationBell: React.FC<NotificationBellProps> = ({ count = 0, onClick }) => (
  <div className="notification-bell" onClick={onClick} style={{ cursor: 'pointer' }}>
    <span role="img" aria-label="bell">🔔</span>
    {count > 0 && <span className="notification-count">{count}</span>}
  </div>
);

export default NotificationBell;
