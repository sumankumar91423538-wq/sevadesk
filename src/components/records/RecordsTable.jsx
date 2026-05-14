import { formatDateTime, maskAadhaar, formatMobile } from '../../utils/formatters';
import { SERVICE_ICONS } from '../../utils/constants';
import Badge from '../common/Badge';
import { MoreVertical, Edit2, Trash2, FileText, CheckCircle, ArrowUpDown } from 'lucide-react';
import { Menu } from '@headlessui/react';

export default function RecordsTable({
  records,
  onSort,
  sortBy,
  sortOrder,
  onEdit,
  onDelete,
  onViewDoc,
  onMarkComplete,
}) {
  const renderSortIcon = (column) => {
    if (sortBy === column) {
      return (
        <ArrowUpDown
          className={`w-3.5 h-3.5 ml-1 inline-block ${
            sortOrder === 'desc' ? 'transform rotate-180 text-primary' : 'text-primary'
          }`}
        />
      );
    }
    return <ArrowUpDown className="w-3.5 h-3.5 ml-1 inline-block text-gray-300 dark:text-gray-600" />;
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      onSort(column, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      onSort(column, 'desc');
    }
  };

  return (
    <div className="w-full overflow-x-auto bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 uppercase text-xs font-semibold border-b border-gray-200 dark:border-gray-800">
          <tr>
            <th scope="col" className="px-6 py-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" onClick={() => handleSort('customer_name')}>
              Customer {renderSortIcon('customer_name')}
            </th>
            <th scope="col" className="px-6 py-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" onClick={() => handleSort('service_type')}>
              Service {renderSortIcon('service_type')}
            </th>
            <th scope="col" className="px-6 py-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" onClick={() => handleSort('status')}>
              Status {renderSortIcon('status')}
            </th>
            <th scope="col" className="px-6 py-4">ID Proof</th>
            <th scope="col" className="px-6 py-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" onClick={() => handleSort('created_at')}>
              Date {renderSortIcon('created_at')}
            </th>
            <th scope="col" className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {records.map((record) => (
            <tr
              key={record.id}
              className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors group"
            >
              <td className="px-6 py-4">
                <div className="font-medium text-gray-900 dark:text-white">
                  {record.customer_name}
                </div>
                <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">
                  {formatMobile(record.mobile_number)}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1.5 text-gray-900 dark:text-gray-300">
                  <span>{SERVICE_ICONS[record.service_type]}</span>
                  {record.service_type}
                </div>
              </td>
              <td className="px-6 py-4">
                <Badge status={record.status} />
              </td>
              <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                {record.aadhaar_number ? maskAadhaar(record.aadhaar_number) : (record.pan_number || '—')}
              </td>
              <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                {formatDateTime(record.created_at)}
              </td>
              <td className="px-6 py-4 text-right">
                <Menu as="div" className="relative inline-block text-left">
                  <Menu.Button className="p-2 text-gray-400 hover:text-primary hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-lg transition-colors focus:outline-none">
                    <MoreVertical className="w-5 h-5" />
                  </Menu.Button>
                  <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl bg-white dark:bg-surface-dark shadow-glass border border-gray-100 dark:border-gray-700/50 focus:outline-none z-20 overflow-hidden">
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
