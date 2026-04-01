/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  stock: number;
  category: string | null;
  createdAt: Date;
}

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'featured';
  showQuickView?: boolean;
  onQuickView?: (product: Product) => void;
  showAddToCart?: boolean;
  className?: string;
}

export default function ProductCard({
  product,
  variant = 'default',
  showQuickView = false,
  onQuickView,
  showAddToCart = true,
  className = '',
}: ProductCardProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock < 10;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isOutOfStock) return;

    setIsAddingToCart(true);

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
        }),
      });

      if (res.ok) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
        router.refresh();
      } else if (res.status === 401) {
        // Redirect to login
        router.push('/login');
      } else {
        console.error('Failed to add to cart');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  };

  // Format price
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price);

  // Compact variant styles
  if (variant === 'compact') {
    return (
      <Link href={`/products/${product.id}`}>
        <div
          className="group relative bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,204,0.3)]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative h-32 w-full">
            <Image
              src={product.imageUrl || '/placeholder.jpg'}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-bold text-sm">Out of Stock</span>
              </div>
            )}
          </div>
          <div className="p-3">
            <h3 className="text-sm font-semibold text-white truncate">{product.name}</h3>
            <p className="text-pink-400 font-bold text-sm mt-1">{formattedPrice}</p>
          </div>
        </div>
      </Link>
    );
  }

  // Featured variant styles
  if (variant === 'featured') {
    return (
      <Link href={`/products/${product.id}`}>
        <div
          className="group relative bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,0,204,0.4)]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative h-64 w-full">
            <Image
              src={product.imageUrl || '/placeholder.jpg'}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                <span className="text-white font-bold text-lg">Sold Out</span>
              </div>
            )}
            {isLowStock && !isOutOfStock && (
              <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full">
                Only {product.stock} left!
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock || isAddingToCart}
              className="w-full py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-sm hover:scale-105 transition-all disabled:opacity-50"
            >
              {isAddingToCart ? 'Adding...' : isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
          <div className="p-4">
            <h3 className="text-lg font-bold text-white">{product.name}</h3>
            <p className="text-pink-400 font-bold text-xl mt-1">{formattedPrice}</p>
            {product.category && (
              <span className="inline-block mt-2 text-xs text-white/40">
                {product.category}
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link href={`/products/${product.id}`}>
      <div
        className="group relative bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,204,0.3)] cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={product.imageUrl || '/placeholder.jpg'}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Stock Badge */}
          {isOutOfStock ? (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-bold text-sm px-2 py-1 bg-red-500/80 rounded-full">
                Out of Stock
              </span>
            </div>
          ) : isLowStock && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full animate-pulse">
              Only {product.stock} left!
            </div>
          )}
          
          {/* Category Badge */}
          {product.category && (
            <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
              {product.category}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white group-hover:text-pink-400 transition-colors line-clamp-1">
            {product.name}
          </h3>
          
          <p className="text-pink-400 font-bold text-xl mt-1">
            {formattedPrice}
          </p>
          
          {product.description && (
            <p className="text-white/60 text-sm mt-2 line-clamp-2">
              {product.description}
            </p>
          )}
        </div>

        {/* Hover Actions */}
        {isHovered && !isOutOfStock && (
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex gap-2">
              {showAddToCart && (
                <button
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                  className="flex-1 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-sm hover:scale-105 transition-all disabled:opacity-50"
                >
                  {isAddingToCart ? (
                    <span className="flex items-center justify-center gap-1">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Adding...
                    </span>
                  ) : (
                    'Add to Cart'
                  )}
                </button>
              )}
              
              {showQuickView && (
                <button
                  onClick={handleQuickView}
                  className="px-3 py-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-all"
                  aria-label="Quick view"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeWidth="1.5" />
                    <circle cx="12" cy="12" r="3" strokeWidth="1.5" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Success Toast */}
        {showSuccess && (
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-sm px-3 py-1 rounded-full shadow-lg animate-fadeInUp">
            Added to cart! ✓
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate(-50%, 10px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out;
        }
      `}</style>
    </Link>
  );
}