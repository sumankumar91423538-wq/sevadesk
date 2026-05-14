import { STATUS_COLORS } from '../../utils/constants';

export default function Badge({ status, className = '' }) {
  const colorMap = STATUS_COLORS[status] || STATUS_COLORS.Pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${colorMap.bg} ${colorMap.text} ${colorMap.border} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${colorMap.dot}`} />
      {status}
    </span>
  );
}
