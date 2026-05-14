import { forwardRef } from 'react';
import { STATUS_OPTIONS, STATUS_COLORS } from '../../utils/constants';

const StatusDropdown = forwardRef(function StatusDropdown(
  { label, error, className = '', ...props },
  ref
) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          className={`input-field appearance-none cursor-pointer ${
            error ? 'border-error focus:ring-red-500/30 focus:border-error' : ''
          }`}
          {...props}
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        {/* Custom arrow indicator */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="text-sm text-error flex items-center gap-1">
          <span className="inline-block w-1 h-1 bg-error rounded-full" />
          {error}
        </p>
      )}
    </div>
  );
});

export default StatusDropdown;
