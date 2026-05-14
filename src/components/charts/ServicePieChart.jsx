import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useDarkMode } from '../../hooks/useDarkMode';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#64748B'];

export default function ServicePieChart({ data }) {
  const { isDark } = useDarkMode();

  const formattedData = useMemo(() => {
    if (!data || data.length === 0) return [{ name: 'No Data', value: 1 }];
    return data;
  }, [data]);

  const isEmpty = !data || data.length === 0;

  return (
    <div className="card p-6 h-80 flex flex-col">
      <h3 className="font-bold text-gray-900 dark:text-white mb-2">Service Breakdown</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={formattedData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              animationDuration={1000}
            >
              {formattedData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={isEmpty ? (isDark ? '#334155' : '#E2E8F0') : COLORS[index % COLORS.length]} 
                />
              ))}
            </Pie>
            {!isEmpty && (
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                  borderColor: isDark ? '#334155' : '#E2E8F0',
                  color: isDark ? '#F8FAFC' : '#0F172A',
                  borderRadius: '0.75rem',
                }}
                itemStyle={{ fontWeight: 600 }}
              />
            )}
            <Legend 
              verticalAlign="bottom" 
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: '12px', color: isDark ? '#94A3B8' : '#64748B' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
