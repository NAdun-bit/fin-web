'use client';

import { SpendingHeader } from './components/spending-header';
import { SpendingMetricCard } from './components/spending-metric-card';
import { SpendingDistributionChart } from './components/spending-distribution-chart';
import { SpendingTrendsChart } from './components/spending-trends-chart';
import { CategoryBreakdown } from './components/category-breakdown';

export default function SpendingPage() {
  const metrics = [
    {
      title: 'Total Spending',
      value: '$245,820',
      change: 15,
      icon: '💰',
      bgColor: 'bg-blue-50',
      iconBgColor: 'bg-blue-100',
    },
    {
      title: 'Avg/User Spending',
      value: '$450 /mo',
      change: 11,
      icon: '👤',
      bgColor: 'bg-purple-50',
      iconBgColor: 'bg-purple-100',
    },
    {
      title: 'Top Category',
      value: 'Food (30%)',
      change: 15,
      icon: '🍔',
      bgColor: 'bg-yellow-50',
      iconBgColor: 'bg-yellow-100',
    },
    {
      title: 'Growth Rate',
      value: '12 %',
      change: 12,
      icon: '📈',
      bgColor: 'bg-green-50',
      iconBgColor: 'bg-green-100',
    },
  ];

  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <SpendingHeader />

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => (
          <SpendingMetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            icon={metric.icon}
            bgColor={metric.bgColor}
            iconBgColor={metric.iconBgColor}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <SpendingDistributionChart />
        <SpendingTrendsChart />
      </div>

      {/* Category Breakdown */}
      <CategoryBreakdown />
    </main>
  );
}
