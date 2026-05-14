import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import BottomNav from './BottomNav';

export default function AppShell({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden relative">
        <Header sidebarOpen={!sidebarCollapsed} setSidebarOpen={setSidebarCollapsed} />
        
        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto pb-20 sm:pb-0 scroll-smooth">
          <div className="page-container min-h-full">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <BottomNav />
      </div>
    </div>
  );
}
