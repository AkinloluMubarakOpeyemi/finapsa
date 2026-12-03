import React from 'react';

interface EmptyStateProps {
  message?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message = 'No data available.' }) => (
  <div className="empty-state">{message}</div>
);

export default EmptyState;
