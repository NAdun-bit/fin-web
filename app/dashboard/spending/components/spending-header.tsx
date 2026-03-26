'use client';

export function SpendingHeader() {
  return (
    <div className="flex items-center justify-between mb-8">
      <h1 className="text-3xl font-bold text-gray-900">Spending Analytics</h1>
      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors">
            📅 Custom
          </button>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          🔄
        </button>
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          🔔
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </div>
  );
}
