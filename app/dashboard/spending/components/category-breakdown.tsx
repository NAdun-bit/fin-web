'use client';

interface CategoryItem {
  category: string;
  totalSpent: string;
  percentage: number;
  avgUser: string;
  trend: number;
}

const categoryData: CategoryItem[] = [
  { category: 'Fixed Expenses', totalSpent: '$98,328', percentage: 40, avgUser: '$192', trend: 5 },
  { category: 'Variable', totalSpent: '$86,037', percentage: 35, avgUser: '$168', trend: -2 },
  { category: 'Emergency', totalSpent: '$36,873', percentage: 15, avgUser: '$72', trend: 12 },
  { category: 'Investments', totalSpent: '$24,582', percentage: 10, avgUser: '$48', trend: 8 },
];

export function CategoryBreakdown() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          <h3 className="text-lg font-semibold text-gray-900">Category Breakdown</h3>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-sm font-medium text-gray-900 bg-gray-100 rounded-md">
            Current
          </button>
          <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
            Compare
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Category</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Total Spent</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">% of Total</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Avg/User</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Trend</th>
            </tr>
          </thead>
          <tbody>
            {categoryData.map((item) => (
              <tr key={item.category} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-gray-900 font-medium">{item.category}</td>
                <td className="py-4 px-4 text-gray-900 font-medium">{item.totalSpent}</td>
                <td className="py-4 px-4 text-gray-600">{item.percentage}%</td>
                <td className="py-4 px-4 text-gray-600">{item.avgUser}</td>
                <td className="py-4 px-4">
                  <span className={`font-semibold ${item.trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {item.trend >= 0 ? '↑' : '↓'} {Math.abs(item.trend)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
