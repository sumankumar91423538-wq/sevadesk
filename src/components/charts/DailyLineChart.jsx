import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useDarkMode } from '../../hooks/useDarkMode';

export default function DailyLineChart({ data }) {
  const { isDark } = useDarkMode();

  const textColor = isDark ? '#94A3B8' : '#64748B'; // slate-400 : slate-500
  const gridColor = isDark ? '#334155' : '#E2E8F0'; // slate-700 : slate-200
  const primaryColor = '#3B82F6'; // blue-500

  // Reverse data to show oldest to newest left to right
  const chartData = useMemo(() => {
    return [...(data || [])].reverse();
  }, [data]);

  return (
    <div className="card p-6 h-80">
      <h3 className="font-bold text-gray-900 dark:text-white mb-6">Entries Last 7 Days</h3>
      <div className="w-full h-full -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 20, left: 0, bottom: 25 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey="date"
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
              dx={-10}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                borderColor: isDark ? '#334155' : '#E2E8F0',
                color: isDark ? '#F8FAFC' : '#0F172A',
                borderRadius: '0.75rem',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
              }}
              itemStyle={{ color: primaryColor, fontWeight: 600 }}
            />
            <Line
              type="monotone"
              dataKey="count"
              name="Entries"
              stroke={primaryColor}
              strokeWidth={3}
              dot={{ fill: primaryColor, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
