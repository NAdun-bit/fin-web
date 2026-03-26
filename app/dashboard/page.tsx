import { Users, Activity, DollarSign, CreditCard } from 'lucide-react';
import { Header } from './components/header';
import { MetricCard } from './components/metric-card';
import { SpendingChart } from './components/spending-chart';
import { GrowthChart } from './components/growth-chart';
import { TopMerchantsChart } from './components/top-merchants-chart';
import { SystemStatus } from './components/system-status';

export default function Dashboard() {
  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <Header />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Users"
              value="10,245"
              icon={Users}
              trend={12}
              comparison="vs last period"
              iconBgColor="bg-blue-600"
            />
            <MetricCard
              title="Active Users"
              value="8,542"
              icon={Activity}
              trend={8}
              comparison="vs last period"
              iconBgColor="bg-purple-600"
            />
            <MetricCard
              title="Total Spending"
              value="$245,000"
              icon={DollarSign}
              trend={15}
              comparison="vs last period"
              iconBgColor="bg-yellow-600"
            />
            <MetricCard
              title="Avg CC Debt"
              value="$2,458"
              icon={CreditCard}
              trend={-5}
              comparison="vs last period"
              iconBgColor="bg-green-600"
            />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-1">
              <SpendingChart />
            </div>
            <div className="lg:col-span-2">
              <GrowthChart />
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TopMerchantsChart />
            </div>
            <div className="lg:col-span-1">
              <SystemStatus />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
