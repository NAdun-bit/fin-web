import { MoreVertical } from 'lucide-react';

interface StatusItem {
  name: string;
  status: 'operational' | 'degraded' | 'down';
  icon?: string;
}

const statusItems: StatusItem[] = [
  { name: 'API Server', status: 'operational' },
  { name: 'Database', status: 'operational' },
  { name: 'Background Jobs', status: 'degraded' },
];

const statusConfig = {
  operational: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    dot: 'bg-green-500',
    text: 'text-green-700',
    label: 'Operational',
  },
  degraded: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    dot: 'bg-yellow-500',
    text: 'text-yellow-700',
    label: 'Degraded',
  },
  down: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    dot: 'bg-red-500',
    text: 'text-red-700',
    label: 'Down',
  },
};

export function SystemStatus() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-blue-600 rounded"></div>
          System Status
        </h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="space-y-3">
        {statusItems.map((item) => {
          const config = statusConfig[item.status];
          return (
            <div
              key={item.name}
              className={`${config.bg} border ${config.border} rounded-lg p-4 flex items-center justify-between`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${config.dot}`}></div>
                <span className={`font-medium ${config.text}`}>{item.name}</span>
              </div>
              <span className={`text-sm font-semibold ${config.text}`}>
                {config.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
