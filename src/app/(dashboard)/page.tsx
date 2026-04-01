import { prisma } from '@/lib/db';
import { getUserFromSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import StatsCards from '@/components/dashboard/stats-cards';

export default async function DashboardPage() {
  const user = await getUserFromSession();
  
  // Check if user is admin
  if (!user || user.role !== 'ADMIN') {
    redirect('/');
  }

  // Fetch dashboard statistics
  const [
    totalProducts,
    totalOrders,
    totalUsers,
    totalRevenue,
    recentOrders,
    lowStockProducts,
    pendingOrders,
    recentUsers,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
    prisma.order.aggregate({
      _sum: {
        total: true,
      },
    }),
    prisma.order.findMany({
      take: 5,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    }),
    prisma.product.findMany({
      where: {
        stock: {
          gt: 0,
          lt: 10,
        },
      },
      take: 5,
      orderBy: {
        stock: 'asc',
      },
    }),
    prisma.order.count({
      where: {
        status: 'PENDING',
      },
    }),
    prisma.user.findMany({
      take: 5,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    }),
  ]);

  const revenue = totalRevenue._sum.total || 0;

  // Calculate percentage changes (example data)
  const previousMonthOrders = await prisma.order.count({
    where: {
      createdAt: {
        lt: new Date(new Date().setMonth(new Date().getMonth() - 1)),
      },
    },
  });
  
  const orderChange = previousMonthOrders 
    ? ((totalOrders - previousMonthOrders) / previousMonthOrders) * 100 
    : 0;

  const statusColors = {
    PENDING: 'bg-yellow-500/20 text-yellow-400',
    PROCESSING: 'bg-blue-500/20 text-blue-400',
    SHIPPED: 'bg-purple-500/20 text-purple-400',
    DELIVERED: 'bg-green-500/20 text-green-400',
    CANCELLED: 'bg-red-500/20 text-red-400',
  };

  const statusLabels = {
    PENDING: 'Pending',
    PROCESSING: 'Processing',
    SHIPPED: 'Shipped',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-white/60 mt-1">
            Welcome back, {user.name || user.email}!
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/dashboard/products/new"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
          >
            + Add Product
          </Link>
          <Link
            href="/"
            target="_blank"
            className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            View Store →
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards 
        stats={[
          {
            title: 'Total Products',
            value: totalProducts,
            icon: () => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20 7L12 12L4 7M12 22V12M12 22L20 17M12 22L4 17M20 17V7M4 7V17" strokeWidth="1.5"/>
              </svg>
            ),
            color: 'from-blue-500 to-cyan-500',
          },
          {
            title: 'Total Orders',
            value: totalOrders,
            icon: () => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 6H21M16 10V6M8 10V6M7 3H17C18.1 3 19 3.9 19 5V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V5C5 3.9 5.9 3 7 3Z" strokeWidth="1.5"/>
              </svg>
            ),
            color: 'from-green-500 to-emerald-500',
            change: Math.round(orderChange),
          },
          {
            title: 'Total Users',
            value: totalUsers,
            icon: () => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M17 21V19C17 16.8 15.2 15 13 15H5C2.8 15 1 16.8 1 19V21M9 11C11.2 11 13 9.2 13 7C13 4.8 11.2 3 9 3C6.8 3 5 4.8 5 7C5 9.2 6.8 11 9 11ZM23 21V19C22.9 16.9 21.4 15.2 19.5 15" strokeWidth="1.5"/>
              </svg>
            ),
            color: 'from-purple-500 to-pink-500',
          },
          {
            title: 'Total Revenue',
            value: revenue,
            icon: () => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2V4M12 20V22M4 12H2M6.5 6.5L5 5M17.5 6.5L19 5M6.5 17.5L5 19M17.5 17.5L19 19M22 12H20M18 12C18 15.3 15.3 18 12 18C8.7 18 6 15.3 6 12C6 8.7 8.7 6 12 6C15.3 6 18 8.7 18 12Z" strokeWidth="1.5"/>
              </svg>
            ),
            color: 'from-yellow-500 to-orange-500',
            prefix: '$',
          },
        ]}
      />

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Pending Orders</p>
              <p className="text-2xl font-bold text-yellow-400">{pendingOrders}</p>
            </div>
            <Link
              href="/dashboard/orders?status=pending"
              className="text-pink-400 text-sm hover:underline"
            >
              View All →
            </Link>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Low Stock Products</p>
              <p className="text-2xl font-bold text-yellow-400">{lowStockProducts.length}</p>
            </div>
            <Link
              href="/dashboard/products?stock=low"
              className="text-pink-400 text-sm hover:underline"
            >
              View All →
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Orders & Low Stock Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Recent Orders</h2>
            <Link
              href="/dashboard/orders"
              className="text-pink-400 text-sm hover:underline"
            >
              View All →
            </Link>
          </div>
          
          {recentOrders.length === 0 ? (
            <p className="text-white/40 text-center py-8">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/dashboard/orders/${order.id}`}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                >
                  <div>
                    <p className="font-mono text-sm">#{order.id.slice(-8)}</p>
                    <p className="text-xs text-white/40">
                      {order.user.name || order.user.email}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-pink-400">${order.total.toFixed(2)}</p>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                        statusColors[order.status as keyof typeof statusColors]
                      }`}
                    >
                      {statusLabels[order.status as keyof typeof statusLabels]}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Products */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Low Stock Products</h2>
            <Link
              href="/dashboard/products"
              className="text-pink-400 text-sm hover:underline"
            >
              View All →
            </Link>
          </div>
          
          {lowStockProducts.length === 0 ? (
            <p className="text-white/40 text-center py-8">All products are well stocked</p>
          ) : (
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/dashboard/products/${product.id}`}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                >
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-xs text-white/40">{product.category || 'Uncategorized'}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-pink-400">${product.price.toFixed(2)}</p>
                    <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-yellow-500/20 text-yellow-400">
                      Stock: {product.stock}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Users */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">New Users</h2>
          <Link
            href="/dashboard/users"
            className="text-pink-400 text-sm hover:underline"
          >
            View All →
          </Link>
        </div>
        
        {recentUsers.length === 0 ? (
          <p className="text-white/40 text-center py-8">No users yet</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/5"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {(user.name?.charAt(0) || user.email.charAt(0)).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{user.name || user.email}</p>
                  <p className="text-xs text-white/40">
                    Joined {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link
          href="/dashboard/products/new"
          className="text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
        >
          <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">➕</div>
          <p className="text-sm">Add Product</p>
        </Link>
        <Link
          href="/dashboard/orders"
          className="text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
        >
          <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">📦</div>
          <p className="text-sm">View Orders</p>
        </Link>
        <Link
          href="/dashboard/products"
          className="text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
        >
          <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">💎</div>
          <p className="text-sm">Manage Products</p>
        </Link>
        <Link
          href="/dashboard/settings"
          className="text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
        >
          <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">⚙️</div>
          <p className="text-sm">Settings</p>
        </Link>
      </div>
    </div>
  );
}