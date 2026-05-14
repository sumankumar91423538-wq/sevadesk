import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useDarkMode } from '../../hooks/useDarkMode';

export default function MonthlyBarChart({ data }) {
  const { isDark } = useDarkMode();

  const textColor = isDark ? '#94A3B8' : '#64748B';
  const gridColor = isDark ? '#334155' : '#E2E8F0';
  const primaryColor = '#3B82F6';

  // Group data by day of month
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    // Create an object to hold counts per day
    const dailyCounts = {};
    
    data.forEach(item => {
      const date = new Date(item.created_at);
      const day = date.getDate();
      dailyCounts[day] = (dailyCounts[day] || 0) + 1;
    });
    
    // Convert to array format for Recharts
    const result = [];
    const daysInMonth = new Date(new Date(data[0].created_at).getFullYear(), new Date(data[0].created_at).getMonth() + 1, 0).getDate();
    
    for (let i = 1; i <= daysInMonth; i++) {
      result.push({
        day: i.toString(),
        count: dailyCounts[i] || 0
      });
    }
    
    return result;
  }, [data]);

  return (
    <div className="card p-6 h-96">
      <h3 className="font-bold text-gray-900 dark:text-white mb-6">Daily Entries for Selected Month</h3>
      <div className="w-full h-full -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 20, left: 0, bottom: 25 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey="day"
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
              cursor={{ fill: isDark ? '#334155' : '#F1F5F9' }}
              itemStyle={{ color: primaryColor, fontWeight: 600 }}
              labelFormatter={(label) => `Day ${label}`}
            />
            <Bar
              dataKey="count"
              name="Entries"
              radius={[4, 4, 0, 0]}
              animationDuration={1000}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={primaryColor} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
