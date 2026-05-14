import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { formatRelativeTime, formatMobile, maskAadhaar } from '../../utils/formatters';
import { SERVICE_ICONS } from '../../utils/constants';
import Badge from '../common/Badge';

export default function RecentActivity({ activities }) {
  if (!activities || activities.length === 0) {
    return (
      <div className="card p-6 h-full flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
        <p>No recent activity</p>
      </div>
    );
  }

  return (
    <div className="card flex flex-col h-full">
      <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
        <h3 className="font-bold text-gray-900 dark:text-white">Recent Activity</h3>
        <Link
          to="/records"
          className="text-sm font-medium text-primary hover:text-primary-600 dark:text-primary-400 flex items-center gap-1"
        >
          View all <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul className="divide-y divide-gray-100 dark:divide-gray-800">
          {activities.map((activity) => (
            <li
              key={activity.id}
              className="p-4 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-lg">
                    {SERVICE_ICONS[activity.service_type]}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                      {activity.customer_name}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {activity.service_type} • {formatMobile(activity.mobile_number)}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {formatRelativeTime(activity.created_at)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge status={activity.status} />
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">
                    {activity.aadhaar_number ? maskAadhaar(activity.aadhaar_number) : (activity.pan_number || '')}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
