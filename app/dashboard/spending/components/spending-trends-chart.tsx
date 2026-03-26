'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { week: 'Week 1', Fixed: 3000, Variable: 2500, Emergency: 1500, Investments: 1800 },
  { week: 'Week 2', Fixed: 4000, Variable: 2800, Emergency: 2000, Investments: 2100 },
  { week: 'Week 3', Fixed: 8500, Variable: 3200, Emergency: 2290, Investments: 2500 },
  { week: 'Week 4', Fixed: 3500, Variable: 2800, Emergency: 1800, Investments: 1900 },
];

export function SpendingTrendsChart() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          <h3 className="text-lg font-semibold text-gray-900">Spending Trends by Category</h3>
        </div>
        <button className="text-gray-400 hover:text-gray-600">⋯</button>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="week" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
          />
          <Legend />
          <Line type="monotone" dataKey="Fixed" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 5 }} />
          <Line type="monotone" dataKey="Variable" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 5 }} />
          <Line type="monotone" dataKey="Emergency" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 5 }} />
          <Line type="monotone" dataKey="Investments" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
