'use client';

import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';
import { MoreVertical } from 'lucide-react';

const data = [
  { name: 'Fixed', value: 40, fill: '#4F46E5' },
  { name: 'Variable', value: 30, fill: '#2563EB' },
  { name: 'Emergency', value: 20, fill: '#F59E0B' },
  { name: 'Investments', value: 10, fill: '#EF4444' },
];

export function SpendingChart() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-blue-600 rounded"></div>
          Spending by Category
        </h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => (
                  <span className="text-sm text-gray-600">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-xs text-gray-600">Fixed: 40</p>
          </div>
        </div>
      </div>
    </div>
  );
}
