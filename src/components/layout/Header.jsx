import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { usePWA } from '../../hooks/usePWA';
import NotificationBell from './NotificationBell';
import Button from '../common/Button';
import { getInitials } from '../../utils/formatters';
import { Download } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/add-entry': 'Add Entry',
  '/records': 'All Records',
  '/pending': 'Pending Work',
  '/completed': 'Completed Work',
  '/reports': 'Reports & Analytics',
  '/settings': 'Settings',
};

export default function Header({ sidebarOpen, setSidebarOpen }) {
  const { user } = useAuth();
  const { canInstall, installApp } = usePWA();
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'SevaDesk';

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-4">
        {/* Mobile menu button could go here, but we use BottomNav for mobile */}
        <h1 className="text-xl font-bold text-gray-900 dark:text-white hidden sm:block">
          {title}
        </h1>
        {/* Mobile title */}
        <div className="flex items-center gap-2 sm:hidden">
           <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
            S
          </div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white truncate max-w-[150px]">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {canInstall && (
          <Button
            variant="primary"
            onClick={installApp}
            icon={Download}
            className="hidden sm:flex text-sm py-1.5 px-3 rounded-lg"
          >
            Install App
          </Button>
        )}
        
        <NotificationBell />

        <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900/50 border border-primary-200 dark:border-primary-700 flex items-center justify-center text-primary-700 dark:text-primary-300 font-bold text-sm overflow-hidden shadow-sm">
          {user?.user_metadata?.avatar_url ? (
            <img
              src={user.user_metadata.avatar_url}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            getInitials(user?.user_metadata?.name || user?.email)
          )}
        </div>
      </div>
    </header>
  );
}
