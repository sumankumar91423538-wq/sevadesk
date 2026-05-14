export const SERVICE_TYPES = [
  'Aadhaar',
  'PAN',
  'Recharge',
  'Print',
  'Passport',
  'Other',
];

export const STATUS_OPTIONS = [
  'Pending',
  'Processing',
  'Completed',
];

export const STATUS_COLORS = {
  Pending: {
    bg: 'bg-amber-50 dark:bg-amber-900/30',
    text: 'text-amber-800 dark:text-amber-300',
    dot: 'bg-amber-500',
    border: 'border-amber-200 dark:border-amber-700/50',
  },
  Processing: {
    bg: 'bg-blue-50 dark:bg-blue-900/30',
    text: 'text-blue-800 dark:text-blue-300',
    dot: 'bg-blue-500',
    border: 'border-blue-200 dark:border-blue-700/50',
  },
  Completed: {
    bg: 'bg-emerald-50 dark:bg-emerald-900/30',
    text: 'text-emerald-800 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    border: 'border-emerald-200 dark:border-emerald-700/50',
  },
};

export const SERVICE_ICONS = {
  Aadhaar: '🆔',
  PAN: '💳',
  Recharge: '📱',
  Print: '🖨️',
  Passport: '📕',
  Other: '📋',
};

export const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
export const MAX_PHOTO_SIZE = 2 * 1024 * 1024; // 2 MB

export const ALLOWED_DOC_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
export const ALLOWED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const SIGNED_URL_EXPIRY = 3600; // 1 hour in seconds
