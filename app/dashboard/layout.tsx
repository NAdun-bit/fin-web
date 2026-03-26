import { Sidebar } from './components/sidebar';

export const metadata = {
  title: 'Dashboard - TrackMySavings',
  description: 'Admin dashboard for TrackMySavings',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
}
