'use client';

interface SpendingMetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  bgColor: string;
  iconBgColor: string;
}

export function SpendingMetricCard({
  title,
  value,
  change,
  icon,
  bgColor,
  iconBgColor,
}: SpendingMetricCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`${iconBgColor} p-3 rounded-lg`}>
          {icon}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <span className={`font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '↑' : '↓'} {Math.abs(change)}%
        </span>
        <span className="text-gray-500">vs last period</span>
      </div>
    </div>
  );
}
