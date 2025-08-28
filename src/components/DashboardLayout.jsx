import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import './DashboardLayout.css';

const DashboardLayout = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  return (
    <>
      <Sidebar 
        isExpanded={isSidebarExpanded}
        onToggle={setIsSidebarExpanded}
      />
      <main className={`content-container ${isSidebarExpanded ? 'sidebar-expanded' : ''}`}>
        <Outlet />
      </main>
    </>
  );
};

export default DashboardLayout;