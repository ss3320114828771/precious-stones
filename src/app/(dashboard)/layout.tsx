import { redirect } from 'next/navigation';
import { getUserFromSession } from '@/lib/auth';
import { isAdmin } from '@/lib/permissions';
import Sidebar from '@/components/dashboard/sidebar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check if user is authenticated and is admin
  const user = await getUserFromSession();
  
  if (!user || !isAdmin(user)) {
    redirect('/');
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}