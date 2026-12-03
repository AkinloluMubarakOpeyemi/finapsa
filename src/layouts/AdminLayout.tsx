import React from 'react';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="admin-layout">
    {children}
  </div>
);

export default AdminLayout;
