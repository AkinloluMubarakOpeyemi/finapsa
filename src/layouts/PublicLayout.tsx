import React from 'react';

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="public-layout">
    {children}
  </div>
);

export default PublicLayout;
