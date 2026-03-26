'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { MoreVertical } from 'lucide-react';

const data = [
  { month: 'Jan', Users: 4000 },
  { month: 'Feb', Users: 5200 },
  { month: 'Mar', Users: 6100 },
  { month: 'Apr', Users: 7300 },
  { month: 'May', Users: 8500 },
  { month: 'Jun', Users: 9200 },
  { month: 'Jul', Users: 10100 },
  { month: 'Aug', Users: 10800 },
  { month: 'Sep', Users: 11500 },
  { month: 'Oct', Users: 12100 },
];

export function GrowthChart() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-blue-600 rounded"></div>
          User Growth Trend
        </h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="Users"
              stroke="#3B82F6"
              dot={{ fill: '#3B82F6', r: 5 }}
              activeDot={{ r: 7 }}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
