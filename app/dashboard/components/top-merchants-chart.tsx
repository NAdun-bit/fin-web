'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { MoreVertical } from 'lucide-react';

const data = [
  { name: 'Walmart', value: 24000 },
  { name: 'Amazon', value: 21000 },
  { name: 'Exxon', value: 18500 },
  { name: 'Starbucks', value: 14000 },
  { name: 'Target', value: 11500 },
  { name: 'Uber', value: 9200 },
  { name: 'Whole Foods', value: 8100 },
  { name: 'Shell', value: 6800 },
];

export function TopMerchantsChart() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-blue-600 rounded"></div>
          Top Merchants
        </h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="value" fill="#2563EB" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
        <div className="w-3 h-3 bg-blue-600 rounded-sm"></div>
        <span>Total Spent</span>
      </div>
    </div>
  );
}
