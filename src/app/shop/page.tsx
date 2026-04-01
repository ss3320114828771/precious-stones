import { prisma } from '@/lib/db';
import ProductCard from '@/components/ui/product-card';
import Link from 'next/link';

interface ShopPageProps {
  searchParams: {
    category?: string;
    search?: string;
    sort?: string;
    page?: string;
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const page = parseInt(searchParams.page || '1');
  const pageSize = 12;
  const skip = (page - 1) * pageSize;

  // Build where clause
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {};
  
  if (searchParams.category) {
    where.category = searchParams.category;
  }
  
  if (searchParams.search) {
    where.OR = [
      { name: { contains: searchParams.search, mode: 'insensitive' } },
      { description: { contains: searchParams.search, mode: 'insensitive' } },
    ];
  }

  // Build order by
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let orderBy: any = { createdAt: 'desc' };
  if (searchParams.sort === 'price_asc') {
    orderBy = { price: 'asc' };
  } else if (searchParams.sort === 'price_desc') {
    orderBy = { price: 'desc' };
  } else if (searchParams.sort === 'name_asc') {
    orderBy = { name: 'asc' };
  } else if (searchParams.sort === 'name_desc') {
    orderBy = { name: 'desc' };
  }

  // Fetch products and categories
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

  const totalPages = Math.ceil(totalProducts / pageSize);
  
  // Filter out null categories
  const validCategories = categories
    .map((cat: { category: string | null }) => cat.category)
    .filter((cat): cat is string => cat !== null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Our Collection
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Explore our exquisite range of precious gemstones, each uniquely crafted with care and tradition
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <form action="/shop" method="GET" className="flex gap-2">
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
                  href="/shop"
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
                window.location.href = `/shop?${params.toString()}`;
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
                window.location.href = `/shop?${params.toString()}`;
              }}
              defaultValue={searchParams.sort || ''}
              className="px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-pink-500"
            >
              <option value="">Sort by: Latest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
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
          <p className="text-white/60 mb-6">
            {searchParams.search 
              ? `No products matching "${searchParams.search}"`
              : 'No products available at the moment'}
          </p>
          {(searchParams.search || searchParams.category) && (
            <Link
              href="/shop"
              className="inline-block px-6 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
            >
              Clear Filters
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {page > 1 && (
                <Link
                  href={`/shop?page=${page - 1}${searchParams.search ? `&search=${searchParams.search}` : ''}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.sort ? `&sort=${searchParams.sort}` : ''}`}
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
                      href={`/shop?page=${pageNum}${searchParams.search ? `&search=${searchParams.search}` : ''}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.sort ? `&sort=${searchParams.sort}` : ''}`}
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
                  href={`/shop?page=${page + 1}${searchParams.search ? `&search=${searchParams.search}` : ''}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.sort ? `&sort=${searchParams.sort}` : ''}`}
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

      {/* Categories Section */}
      {validCategories.length > 0 && products.length > 0 && (
        <div className="mt-12 pt-8 border-t border-white/10">
          <h2 className="text-2xl font-bold mb-6 text-center">Shop by Category</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/shop"
              className={`px-4 py-2 rounded-full transition-all ${
                !searchParams.category
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              All
            </Link>
            {validCategories.map((category) => (
              <Link
                key={category}
                href={`/shop?category=${category}`}
                className={`px-4 py-2 rounded-full transition-all ${
                  searchParams.category === category
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Newsletter Section */}
      <div className="mt-12 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-2">Never Miss a New Arrival</h3>
        <p className="text-white/60 mb-6">Subscribe to get updates on new gemstones and exclusive offers</p>
        <form className="max-w-md mx-auto flex gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-full bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}