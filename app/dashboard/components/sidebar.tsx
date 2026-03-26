import Link from 'next/link';
import { 
  LayoutGrid, 
  BarChart3, 
  Users, 
  CreditCard, 
  Store, 
  TrendingUp, 
  FileText, 
  Bell 
} from 'lucide-react';

export function Sidebar() {
  const navItems = [
    { icon: LayoutGrid, label: 'Dashboard', href: '/dashboard', active: true },
    { icon: BarChart3, label: 'Spending', href: '/dashboard/spending' },
    { icon: Users, label: 'Users', href: '/dashboard/users' },
    { icon: CreditCard, label: 'Credit Cards', href: '/dashboard/credit-cards' },
    { icon: Store, label: 'Merchants', href: '/dashboard/merchants' },
    { icon: TrendingUp, label: 'Performance', href: '/dashboard/performance' },
    { icon: FileText, label: 'Reports', href: '/dashboard/reports' },
    { icon: Bell, label: 'Alerts', href: '/dashboard/alerts' },
  ];

  return (
    <aside className="w-56 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <span className="font-bold text-lg text-gray-900">TrackMySavings</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Quick Stats */}
      <div className="p-4 border-t border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">
          Quick Stats
        </h3>
        <div className="space-y-2">
          <div>
            <p className="text-xs text-gray-600">Total Users</p>
            <p className="text-lg font-bold text-gray-900">10.2K</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Active Alerts</p>
            <p className="text-lg font-bold">
              <span className="text-red-600">2</span>
            </p>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500 truncate">admin@company.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
