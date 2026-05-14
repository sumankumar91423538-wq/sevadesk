import { SERVICE_TYPES, STATUS_OPTIONS } from '../../utils/constants';

export default function FilterBar({ params, updateParams }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={params.serviceType}
        onChange={(e) => updateParams({ serviceType: e.target.value })}
        className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-colors cursor-pointer"
      >
        <option value="">All Services</option>
        {SERVICE_TYPES.map((service) => (
          <option key={service} value={service}>
            {service}
          </option>
        ))}
      </select>

      <select
        value={params.status}
        onChange={(e) => updateParams({ status: e.target.value })}
        className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-colors cursor-pointer"
      >
        <option value="">All Statuses</option>
        {STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <div className="flex items-center gap-2">
        <input
          type="date"
          value={params.dateFrom ? params.dateFrom.split('T')[0] : ''}
          onChange={(e) => {
             const val = e.target.value;
             updateParams({ dateFrom: val ? `${val}T00:00:00.000Z` : '' });
          }}
          className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-colors"
          title="Start Date"
        />
        <span className="text-gray-400 text-sm">to</span>
        <input
          type="date"
          value={params.dateTo ? params.dateTo.split('T')[0] : ''}
          onChange={(e) => {
            const val = e.target.value;
            updateParams({ dateTo: val ? `${val}T23:59:59.999Z` : '' });
          }}
          className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-colors"
          title="End Date"
        />
      </div>
      
      {(params.serviceType || params.status || params.dateFrom || params.dateTo) && (
        <button
          onClick={() => updateParams({ serviceType: '', status: '', dateFrom: '', dateTo: '' })}
          className="text-sm text-gray-500 hover:text-error dark:text-gray-400 dark:hover:text-red-400 transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
