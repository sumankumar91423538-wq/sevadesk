import { MoreVertical, Edit2, Trash2, FileText, CheckCircle } from 'lucide-react';
import { Menu } from '@headlessui/react';
import { motion } from 'framer-motion';
import { formatRelativeTime, maskAadhaar, formatMobile, getInitials } from '../../utils/formatters';
import { SERVICE_ICONS } from '../../utils/constants';
import Badge from '../common/Badge';

export default function RecordCard({ record, onEdit, onDelete, onViewDoc, onMarkComplete }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 relative"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary dark:text-primary-400 font-semibold text-sm">
            {record.profile_photo_url ? (
              <img src="placeholder" alt="" className="w-full h-full rounded-full object-cover" />
            ) : (
              getInitials(record.customer_name)
            )}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white leading-tight">
              {record.customer_name}
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {formatMobile(record.mobile_number)}
            </p>
          </div>
        </div>

        <Menu as="div" className="relative inline-block text-left">
          <Menu.Button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <MoreVertical className="w-5 h-5" />
          </Menu.Button>
          <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl bg-white dark:bg-surface-dark shadow-glass border border-gray-100 dark:border-gray-700/50 focus:outline-none z-10 overflow-hidden">
            <div className="py-1">
              {onMarkComplete && record.status !== 'Completed' && (
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => onMarkComplete(record)}
                      className={`${active ? 'bg-gray-50 dark:bg-gray-800' : ''} flex w-full items-center px-4 py-2 text-sm text-success font-medium`}
                    >
                      <CheckCircle className="mr-2 h-4 w-4" /> Mark Complete
                    </button>
                  )}
                </Menu.Item>
              )}
              {onViewDoc && (record.document_url || record.profile_photo_url) && (
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => onViewDoc(record)}
                      className={`${active ? 'bg-gray-50 dark:bg-gray-800' : ''} flex w-full items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300`}
                    >
                      <FileText className="mr-2 h-4 w-4" /> View Docs
                    </button>
                  )}
                </Menu.Item>
              )}
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onEdit(record)}
                    className={`${active ? 'bg-gray-50 dark:bg-gray-800' : ''} flex w-full items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300`}
                  >
                    <Edit2 className="mr-2 h-4 w-4" /> Edit Record
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onDelete(record)}
                    className={`${active ? 'bg-red-50 dark:bg-red-900/20' : ''} flex w-full items-center px-4 py-2 text-sm text-error`}
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Menu>
      </div>

      <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm mt-4">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-xs mb-1">Service</p>
          <p className="font-medium text-gray-900 dark:text-white flex items-center gap-1.5">
            {SERVICE_ICONS[record.service_type]} {record.service_type}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-xs mb-1">Status</p>
          <Badge status={record.status} />
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-xs mb-1">Aadhaar/PAN</p>
          <p className="font-medium text-gray-900 dark:text-white truncate">
            {record.aadhaar_number ? maskAadhaar(record.aadhaar_number) : (record.pan_number || '—')}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-xs mb-1">Added</p>
          <p className="font-medium text-gray-900 dark:text-white">
            {formatRelativeTime(record.created_at)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
