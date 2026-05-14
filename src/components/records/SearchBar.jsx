import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search by name, mobile, Aadhaar, PAN...' }) {
  return (
    <div className="relative w-full md:max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-surface-dark focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 sm:text-sm transition-all duration-200"
        placeholder={placeholder}
      />
    </div>
  );
}
