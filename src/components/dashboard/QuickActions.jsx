import { Link } from 'react-router-dom';
import { PlusCircle, FolderOpen, Clock, Download } from 'lucide-react';
import { usePWA } from '../../hooks/usePWA';

export default function QuickActions() {
  const { canInstall, installApp } = usePWA();

  const actions = [
    { label: 'Add New Entry', icon: PlusCircle, route: '/add-entry', color: 'bg-primary text-white hover:bg-primary-600' },
    { label: 'View Records', icon: FolderOpen, route: '/records', color: 'bg-white dark:bg-surface-dark text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800' },
    { label: 'Pending Work', icon: Clock, route: '/pending', color: 'bg-white dark:bg-surface-dark text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Link
            key={action.route}
            to={action.route}
            className={`flex flex-col items-center justify-center p-6 rounded-xl transition-all duration-200 active:scale-95 shadow-sm ${action.color}`}
          >
            <Icon className="w-8 h-8 mb-3" />
            <span className="font-semibold text-sm text-center">{action.label}</span>
          </Link>
        );
      })}
      
      {canInstall ? (
        <button
          onClick={installApp}
          className="flex flex-col items-center justify-center p-6 rounded-xl transition-all duration-200 active:scale-95 shadow-sm bg-gradient-to-br from-purple-500 to-indigo-600 text-white hover:shadow-lg hover:shadow-indigo-500/30"
        >
          <Download className="w-8 h-8 mb-3" />
          <span className="font-semibold text-sm text-center">Install App</span>
        </button>
      ) : (
        <div className="hidden md:flex flex-col items-center justify-center p-6 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-600">
          <span className="text-sm font-medium">App Installed</span>
        </div>
      )}
    </div>
  );
}
