import { prisma } from '@/lib/db';
import { getUserFromSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

interface OrderPageProps {
  searchParams: {
    status?: string;
    page?: string;
  };
}

export default async function OrdersPage({ searchParams }: OrderPageProps) {
  const user = await getUserFromSession();
  
  // Check if user is admin
  if (!user || user.role !== 'ADMIN') {
    redirect('/');
  }

  const page = parseInt(searchParams.page || '1');
  const pageSize = 10;
  const skip = (page - 1) * pageSize;

  // Build where clause
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {};
  if (searchParams.status && searchParams.status !== 'all') {
    where.status = searchParams.status.toUpperCase();
  }

  // Fetch orders with pagination
  const [orders, totalOrders] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                imageUrl: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: pageSize,
    }),
    prisma.order.count({ where }),
  ]);

  const totalPages = Math.ceil(totalOrders / pageSize);

  // Status counts for filtering
  const statusCounts = await prisma.order.groupBy({
    by: ['status'],
    _count: true,
  });

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-500/20 text-yellow-400 border-yellow-500',
    PROCESSING: 'bg-blue-500/20 text-blue-400 border-blue-500',
    SHIPPED: 'bg-purple-500/20 text-purple-400 border-purple-500',
    DELIVERED: 'bg-green-500/20 text-green-400 border-green-500',
    CANCELLED: 'bg-red-500/20 text-red-400 border-red-500',
  };

  const statusLabels: Record<string, string> = {
    PENDING: 'Pending',
    PROCESSING: 'Processing',
    SHIPPED: 'Shipped',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-white/60 mt-1">Manage and track customer orders</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        <Link
          href="/dashboard/orders"
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            !searchParams.status || searchParams.status === 'all'
              ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
          }`}
        >
          All ({totalOrders})
        </Link>
        {statusCounts.map((count) => (
          <Link
            key={count.status}
            href={`/dashboard/orders?status=${count.status.toLowerCase()}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              searchParams.status === count.status.toLowerCase()
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            {statusLabels[count.status] || count.status} ({count._count})
          </Link>
        ))}
      </div>

      {/* Orders Table */}
      {orders.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 text-center">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-white/30"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M20 7L12 12L4 7M12 22V12M12 22L20 17M12 22L4 17M20 17V7M4 7V17" strokeWidth="1.5"/>
          </svg>
          <h3 className="text-xl font-semibold mb-2">No Orders Found</h3>
          <p className="text-white/60">No orders match your current filters.</p>
        </div>
      ) : (
        <>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-black/30 border-b border-white/10">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-white/60">Order ID</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-white/60">Customer</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-white/60">Date</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-white/60">Items</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-white/60">Total</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-white/60">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-white/60">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm">#{order.id.slice(-8)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium">{order.user.name || order.user.email}</p>
                          <p className="text-xs text-white/40">{order.user.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {order.items.reduce((sum: number, item) => sum + item.quantity, 0)} items
                      </td>
                      <td className="px-4 py-3 font-semibold text-pink-400">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                            statusColors[order.status] || 'bg-gray-500/20 text-gray-400 border-gray-500'
                          }`}
                        >
                          {statusLabels[order.status] || order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/dashboard/orders/${order.id}`}
                          className="text-pink-400 hover:text-pink-300 text-sm transition-colors"
                        >
                          View Details →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {page > 1 && (
                <Link
                  href={`/dashboard/orders?page=${page - 1}${searchParams.status ? `&status=${searchParams.status}` : ''}`}
                  className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  ← Previous
                </Link>
              )}
              <span className="px-4 py-2 text-white/60">
                Page {page} of {totalPages}
              </span>
              {page < totalPages && (
                <Link
                  href={`/dashboard/orders?page=${page + 1}${searchParams.status ? `&status=${searchParams.status}` : ''}`}
                  className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  Next →
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}