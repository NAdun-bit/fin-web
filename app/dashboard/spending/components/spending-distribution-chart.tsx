'use client';

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Fixed', value: 40 },
  { name: 'Variable', value: 35 },
  { name: 'Emergency', value: 15 },
  { name: 'Investments', value: 10 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

interface CustomLabelProps {
  name: string;
  value: number;
}

const CustomLabel = ({ name, value }: CustomLabelProps) => {
  return `${name}: ${value}`;
};

export function SpendingDistributionChart() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          <h3 className="text-lg font-semibold text-gray-900">Spending Distribution</h3>
        </div>
        <button className="text-gray-400 hover:text-gray-600">⋯</button>
      </div>

      <div className="flex justify-center">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
            label={({ name, value }) => `${name}: ${value}%`}
            labelLine={false}
            >

              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value) => {
                const item = data.find(d => d.name === value);
                return item ? `${value}` : value;
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS[index] }}></div>
            <span className="text-sm text-gray-600">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
