import { notFound, redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { getUserFromSession } from '@/lib/auth';

interface ProductDetailPageProps {
  params: Promise<{ productId: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const user = await getUserFromSession();
  
  // Check if user is admin
  if (!user || user.role !== 'ADMIN') {
    redirect('/');
  }

  const { productId } = await params;

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: {
      orderItems: {
        include: {
          order: {
            select: {
              id: true,
              createdAt: true,
              status: true,
            },
          },
        },
        take: 10,
        orderBy: {
          order: {
            createdAt: 'desc',
          },
        },
      },
    },
  });

  if (!product) {
    notFound();
  }

  const totalSales = product.orderItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const totalQuantitySold = product.orderItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock < 10;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/products"
              className="text-pink-400 hover:text-pink-300 transition-colors"
            >
              ← Back to Products
            </Link>
            <h1 className="text-3xl font-bold">{product.name}</h1>
          </div>
          <p className="text-white/60 mt-1">Product ID: {product.id.slice(-8)}</p>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/dashboard/products/${product.id}/edit`}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
          >
            Edit Product
          </Link>
          <Link
            href={`/shop/${product.id}`}
            target="_blank"
            className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            View on Site →
          </Link>
        </div>
      </div>

      {/* Product Info Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Images */}
        <div className="lg:col-span-1">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sticky top-24">
            <div className="relative h-64 rounded-xl overflow-hidden bg-white/5">
              {product.imageUrl ? (
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl text-white/30">
                  💎
                </div>
              )}
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs text-white/40">
                {product.imageUrl ? product.imageUrl : 'No image uploaded'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Product Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-white/60">Product Name</p>
                <p className="font-medium">{product.name}</p>
              </div>
              <div>
                <p className="text-sm text-white/60">Category</p>
                <p className="font-medium">{product.category || 'Uncategorized'}</p>
              </div>
              <div>
                <p className="text-sm text-white/60">Price</p>
                <p className="text-2xl font-bold text-pink-400">${product.price.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-white/60">Stock Status</p>
                <div>
                  {isOutOfStock ? (
                    <span className="inline-block px-3 py-1 rounded-full text-sm bg-red-500/20 text-red-400 border border-red-500">
                      Out of Stock
                    </span>
                  ) : isLowStock ? (
                    <span className="inline-block px-3 py-1 rounded-full text-sm bg-yellow-500/20 text-yellow-400 border border-yellow-500">
                      Low Stock ({product.stock} left)
                    </span>
                  ) : (
                    <span className="inline-block px-3 py-1 rounded-full text-sm bg-green-500/20 text-green-400 border border-green-500">
                      In Stock ({product.stock} available)
                    </span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-white/60">Created</p>
                <p>{new Date(product.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-white/60">Last Updated</p>
                <p>{new Date(product.updatedAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Description</h2>
            <p className="text-white/80 leading-relaxed">
              {product.description || 'No description provided.'}
            </p>
          </div>

          {/* Sales Stats */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Sales Statistics</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <p className="text-2xl font-bold text-pink-400">{totalQuantitySold}</p>
                <p className="text-sm text-white/60">Units Sold</p>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <p className="text-2xl font-bold text-pink-400">${totalSales.toFixed(2)}</p>
                <p className="text-sm text-white/60">Total Revenue</p>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          {product.orderItems.length > 0 && (
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-2 text-sm text-white/60">Order ID</th>
                      <th className="text-left py-2 text-sm text-white/60">Date</th>
                      <th className="text-left py-2 text-sm text-white/60">Quantity</th>
                      <th className="text-left py-2 text-sm text-white/60">Total</th>
                      <th className="text-left py-2 text-sm text-white/60">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.orderItems.map((item) => (
                      <tr key={item.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="py-2 font-mono text-sm">
                          <Link
                            href={`/dashboard/orders/${item.order.id}`}
                            className="text-pink-400 hover:underline"
                          >
                            #{item.order.id.slice(-8)}
                          </Link>
                        </td>
                        <td className="py-2 text-sm">
                          {new Date(item.order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-2 text-sm">{item.quantity}</td>
                        <td className="py-2 text-sm">${(item.quantity * item.price).toFixed(2)}</td>
                        <td className="py-2">
                          <span
                            className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                              item.order.status === 'DELIVERED'
                                ? 'bg-green-500/20 text-green-400'
                                : item.order.status === 'CANCELLED'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}
                          >
                            {item.order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 text-center">
                <Link
                  href={`/dashboard/orders?product=${product.id}`}
                  className="text-sm text-pink-400 hover:underline"
                >
                  View all orders containing this product →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}