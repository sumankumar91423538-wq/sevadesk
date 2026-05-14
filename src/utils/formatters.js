import { format, formatDistanceToNow, parseISO, isToday, isYesterday } from 'date-fns';

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
  return format(date, 'dd MMM yyyy');
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
  return format(date, 'dd MMM yyyy, hh:mm a');
};

export const formatRelativeTime = (dateStr) => {
  if (!dateStr) return '—';
  const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
  if (isToday(date)) return `Today, ${format(date, 'hh:mm a')}`;
  if (isYesterday(date)) return `Yesterday, ${format(date, 'hh:mm a')}`;
  return formatDistanceToNow(date, { addSuffix: true });
};

export const formatMobile = (number) => {
  if (!number) return '—';
  if (number.length === 10) {
    return `${number.slice(0, 5)}-${number.slice(5)}`;
  }
  return number;
};

export const formatAadhaar = (number) => {
  if (!number) return '—';
  if (number.length === 12) {
    return `${number.slice(0, 4)} ${number.slice(4, 8)} ${number.slice(8)}`;
  }
  return number;
};

export const maskAadhaar = (number) => {
  if (!number || number.length !== 12) return '—';
  return `XXXX XXXX ${number.slice(8)}`;
};

export const truncateText = (text, maxLength = 30) => {
  if (!text) return '—';
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

export const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const getDateRange = (type) => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000 - 1);

  switch (type) {
    case 'today':
      return { start: startOfDay.toISOString(), end: endOfDay.toISOString() };
    case 'week': {
      const startOfWeek = new Date(startOfDay);
      startOfWeek.setDate(startOfWeek.getDate() - 6);
      return { start: startOfWeek.toISOString(), end: endOfDay.toISOString() };
    }
    case 'month': {
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      return { start: startOfMonth.toISOString(), end: endOfDay.toISOString() };
    }
    default:
      return { start: startOfDay.toISOString(), end: endOfDay.toISOString() };
  }
};
