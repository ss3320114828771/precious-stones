import { prisma } from '@/lib/db';
import { getUserFromSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface ProductsPageProps {
  searchParams: {
    page?: string;
    search?: string;
    category?: string;
    sort?: string;
  };
}

interface Category {
  category: string | null;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const user = await getUserFromSession();
  
  // Check if user is admin
  if (!user || user.role !== 'ADMIN') {
    redirect('/');
  }

  const page = parseInt(searchParams.page || '1');
  const pageSize = 12;
  const skip = (page - 1) * pageSize;

  // Build where clause
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {};
  
  if (searchParams.search) {
    where.OR = [
      { name: { contains: searchParams.search, mode: 'insensitive' } },
      { description: { contains: searchParams.search, mode: 'insensitive' } },
    ];
  }
  
  if (searchParams.category && searchParams.category !== 'all') {
    where.category = searchParams.category;
  }

  // Build order by
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let orderBy: any = { createdAt: 'desc' };
  if (searchParams.sort === 'name_asc') {
    orderBy = { name: 'asc' };
  } else if (searchParams.sort === 'name_desc') {
    orderBy = { name: 'desc' };
  } else if (searchParams.sort === 'price_asc') {
    orderBy = { price: 'asc' };
  } else if (searchParams.sort === 'price_desc') {
    orderBy = { price: 'desc' };
  } else if (searchParams.sort === 'stock_asc') {
    orderBy = { stock: 'asc' };
  } else if (searchParams.sort === 'stock_desc') {
    orderBy = { stock: 'desc' };
  }

  // Fetch products with pagination
  const [products, totalProducts, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: pageSize,
    }),
    prisma.product.count({ where }),
    prisma.product.findMany({
      select: { category: true },
      distinct: ['category'],
      where: { category: { not: null } },
    }),
  ]);

  // Filter out null categories and convert to string array
  const validCategories = categories
    .map((cat: Category) => cat.category)
    .filter((cat): cat is string => cat !== null);

  const totalPages = Math.ceil(totalProducts / pageSize);

  // Stock statistics
  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock < 10).length;
  const outOfStockProducts = products.filter(p => p.stock === 0).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-white/60 mt-1">Manage your product catalog</p>
        </div>
        <Link
          href="/dashboard/products/new"
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
        >
          + Add New Product
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
          <p className="text-white/60 text-sm">Total Products</p>
          <p className="text-2xl font-bold">{totalProducts}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
          <p className="text-white/60 text-sm">Categories</p>
          <p className="text-2xl font-bold">{validCategories.length}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
          <p className="text-white/60 text-sm">Low Stock</p>
          <p className="text-2xl font-bold text-yellow-400">{lowStockProducts}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
          <p className="text-white/60 text-sm">Out of Stock</p>
          <p className="text-2xl font-bold text-red-400">{outOfStockProducts}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <form action="/dashboard/products" method="GET" className="flex gap-2">
              <input
                type="text"
                name="search"
                defaultValue={searchParams.search || ''}
                placeholder="Search products..."
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
              >
                Search
              </button>
              {searchParams.search && (
                <Link
                  href="/dashboard/products"
                  className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  Clear
                </Link>
              )}
            </form>
          </div>

          {/* Category Filter */}
          <div>
            <select
              onChange={(e) => {
                const params = new URLSearchParams();
                if (searchParams.search) params.set('search', searchParams.search);
                if (e.target.value && e.target.value !== 'all') params.set('category', e.target.value);
                if (searchParams.sort) params.set('sort', searchParams.sort);
                window.location.href = `/dashboard/products?${params.toString()}`;
              }}
              defaultValue={searchParams.category || 'all'}
              className="px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-pink-500"
            >
              <option value="all">All Categories</option>
              {validCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              onChange={(e) => {
                const params = new URLSearchParams();
                if (searchParams.search) params.set('search', searchParams.search);
                if (searchParams.category) params.set('category', searchParams.category);
                if (e.target.value) params.set('sort', e.target.value);
                window.location.href = `/dashboard/products?${params.toString()}`;
              }}
              defaultValue={searchParams.sort || ''}
              className="px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-pink-500"
            >
              <option value="">Sort by: Latest</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="stock_asc">Stock: Low to High</option>
              <option value="stock_desc">Stock: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 text-center">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-white/30"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M20 7L12 12L4 7M12 22V12M12 22L20 17M12 22L4 17M20 17V7M4 7V17" strokeWidth="1.5"/>
          </svg>
          <h3 className="text-xl font-semibold mb-2">No Products Found</h3>
          <p className="text-white/60 mb-6">Get started by adding your first product</p>
          <Link
            href="/dashboard/products/new"
            className="inline-block px-6 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
          >
            + Add New Product
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,204,0.3)]"
              >
                {/* Product Image */}
                <Link href={`/dashboard/products/${product.id}`}>
                  <div className="relative h-48 w-full overflow-hidden bg-white/5">
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl text-white/30">
                        💎
                      </div>
                    )}
                    
                    {/* Stock Badge */}
                    {product.stock === 0 ? (
                      <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                        Out of Stock
                      </div>
                    ) : product.stock < 10 ? (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs px-2 py-1 rounded-full">
                        Low Stock: {product.stock}
                      </div>
                    ) : null}
                  </div>
                </Link>

                {/* Product Info */}
                <div className="p-4">
                  <Link href={`/dashboard/products/${product.id}`}>
                    <h3 className="font-semibold text-lg hover:text-pink-400 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>
                  
                  {product.category && (
                    <p className="text-white/40 text-xs mt-1">{product.category}</p>
                  )}
                  
                  <div className="flex justify-between items-center mt-3">
                    <p className="text-pink-400 font-bold text-xl">
                      ${product.price.toFixed(2)}
                    </p>
                    <p className="text-white/60 text-sm">
                      Stock: {product.stock}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <Link
                      href={`/dashboard/products/${product.id}`}
                      className="flex-1 text-center px-3 py-1.5 rounded-lg bg-white/10 text-white text-sm hover:bg-white/20 transition-all"
                    >
                      View
                    </Link>
                    <Link
                      href={`/dashboard/products/${product.id}/edit`}
                      className="flex-1 text-center px-3 py-1.5 rounded-lg bg-pink-500/20 text-pink-400 text-sm hover:bg-pink-500/30 transition-all"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {page > 1 && (
                <Link
                  href={`/dashboard/products?page=${page - 1}${searchParams.search ? `&search=${searchParams.search}` : ''}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.sort ? `&sort=${searchParams.sort}` : ''}`}
                  className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  ← Previous
                </Link>
              )}
              
              <div className="flex gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum: number;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (page <= 3) {
                    pageNum = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }
                  
                  return (
                    <Link
                      key={pageNum}
                      href={`/dashboard/products?page=${pageNum}${searchParams.search ? `&search=${searchParams.search}` : ''}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.sort ? `&sort=${searchParams.sort}` : ''}`}
                      className={`px-3 py-2 rounded-lg transition-all ${
                        page === pageNum
                          ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {pageNum}
                    </Link>
                  );
                })}
              </div>

              {page < totalPages && (
                <Link
                  href={`/dashboard/products?page=${page + 1}${searchParams.search ? `&search=${searchParams.search}` : ''}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.sort ? `&sort=${searchParams.sort}` : ''}`}
                  className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  Next →
                </Link>
              )}
            </div>
          )}

          {/* Results Info */}
          <div className="text-center text-white/40 text-sm">
            Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, totalProducts)} of {totalProducts} products
          </div>
        </>
      )}
    </div>
  );
}