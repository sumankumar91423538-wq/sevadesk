import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, FolderOpen, Clock, Settings } from 'lucide-react';

const tabs = [
  { icon: LayoutDashboard, label: 'Dash', route: '/dashboard' },
  { icon: Clock, label: 'Pending', route: '/pending' },
  { icon: PlusCircle, label: 'Add', route: '/add-entry', isCenter: true },
  { icon: FolderOpen, label: 'Records', route: '/records' },
  { icon: Settings, label: 'Settings', route: '/settings' },
];

export default function BottomNav() {
  return (
    <nav className="sm:hidden fixed bottom-0 w-full bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 z-50 pb-safe">
      <div className="flex items-center justify-around h-16 px-2 relative">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          
          if (tab.isCenter) {
            return (
              <NavLink
                key={tab.route}
                to={tab.route}
                className="relative -top-5 flex flex-col items-center justify-center w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 transform transition-transform active:scale-95"
              >
                <Icon className="w-6 h-6" />
                <span className="sr-only">{tab.label}</span>
              </NavLink>
            );
          }

          return (
            <NavLink
              key={tab.route}
              to={tab.route}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${
                  isActive
                    ? 'text-primary dark:text-primary-400'
                    : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
