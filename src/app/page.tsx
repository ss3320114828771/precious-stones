import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import ProductCard from '@/components/ui/product-card';

export default async function HomePage() {
  // Fetch featured products (latest 3)
  const featuredProducts = await prisma.product.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' },
  });

  // Fetch categories for quick navigation
  const categories = await prisma.product.findMany({
    select: { category: true },
    distinct: ['category'],
    where: { category: { not: null } },
    take: 4,
  });

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center text-center">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent animate-glow">
            Precious Stones Factory
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 mb-8">
            Discover the finest gemstones crafted with centuries of tradition and passion
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/products"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-pink-500/50"
            >
              Shop Now
            </Link>
            <Link
              href="/about"
              className="px-8 py-3 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Collection</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Discover our handpicked selection of exquisite gemstones
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-block px-8 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-all duration-300"
            >
              View All Products →
            </Link>
          </div>
        </section>
      )}

      {/* Categories Section */}
      {categories.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.category}
                href={`/products?category=${cat.category}`}
                className="group relative h-40 rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/80 to-purple-500/80 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{cat.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Health Benefits Section */}
      <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Health Benefits of Gemstones</h2>
            <p className="text-lg text-white/80 mb-4">
              Precious stones are not only beautiful but also believed to bring health, balance, and prosperity. 
              They have been used for centuries in holistic healing to support physical and emotional well‑being.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/10 p-3 rounded-lg">
                <p className="font-semibold">💎 Amethyst</p>
                <p className="text-sm text-white/60">Calms the mind, reduces stress</p>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <p className="font-semibold">💖 Rose Quartz</p>
                <p className="text-sm text-white/60">Love, self-acceptance, emotional healing</p>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <p className="font-semibold">🔮 Clear Quartz</p>
                <p className="text-sm text-white/60">Energy amplification, clarity</p>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <p className="font-semibold">🔥 Citrine</p>
                <p className="text-sm text-white/60">Prosperity, positivity, creativity</p>
              </div>
            </div>
          </div>
          <div className="relative h-80 rounded-xl overflow-hidden">
            <Image
              src="/n1.jpeg"
              alt="Gemstones healing"
              fill
              className="object-cover rounded-xl"
            />
          </div>
        </div>
        <div className="mt-8 text-center pt-6 border-t border-white/10">
          <p className="text-sm italic text-white/60">
            ~ Hafiz Sajid Syed, Administrator
          </p>
          <p className="text-xs text-white/40 mt-2">
            For inquiries: hafiz.sajid.syed@gmail.com
          </p>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
        <p className="text-white/60 mb-6">Get updates on new arrivals and exclusive offers</p>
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
      </section>
    </div>
  );
}