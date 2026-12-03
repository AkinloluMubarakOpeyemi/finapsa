import React from 'react';

const TeacherLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="teacher-layout">
    {children}
  </div>
);

export default TeacherLayout;
