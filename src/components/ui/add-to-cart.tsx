'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface AddToCartProps {
  productId: string;
  productName?: string;
  price?: number;
  stock?: number;
  variant?: string;
  onSuccess?: () => void;
  className?: string;
  showQuantity?: boolean;
}

export default function AddToCartButton({
  productId,
  productName,
  price,
  stock = 999,
  variant,
  onSuccess,
  className = '',
  showQuantity = true,
}: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const increaseQuantity = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const addToCart = async () => {
    if (loading) return;
    
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          quantity,
          variant: variant || null,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        
        // Show success message
        setTimeout(() => {
          setSuccess(false);
        }, 3000);
        
        // Call onSuccess callback if provided
        if (onSuccess) {
          onSuccess();
        }
        
        // Refresh router to update cart count
        router.refresh();
      } else {
        setError(data.error || 'Failed to add to cart');
        
        // If unauthorized, redirect to login
        if (res.status === 401) {
          setTimeout(() => {
            router.push('/login');
          }, 1500);
        }
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Check if product is out of stock
  const isOutOfStock = stock <= 0;

  return (
    <div className={`w-full ${className}`}>
      {/* Quantity Selector */}
      {showQuantity && !isOutOfStock && (
        <div className="flex items-center gap-4 mb-4">
          <span className="text-white/70">Quantity:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={decreaseQuantity}
              disabled={quantity <= 1 || loading}
              className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="w-12 text-center text-white font-medium">
              {quantity}
            </span>
            <button
              onClick={increaseQuantity}
              disabled={quantity >= stock || loading}
              className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          {stock < 10 && stock > 0 && (
            <span className="text-xs text-yellow-400">
              Only {stock} left!
            </span>
          )}
        </div>
      )}

      {/* Add to Cart Button */}
      <button
        onClick={addToCart}
        disabled={loading || isOutOfStock}
        className={`
          w-full py-3 px-6 rounded-full font-bold text-white
          transition-all duration-300 transform hover:scale-105
          focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-transparent
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
          ${isOutOfStock 
            ? 'bg-gray-500 cursor-not-allowed' 
            : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:shadow-[0_0_20px_rgba(255,0,204,0.5)]'
          }
        `}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Adding to Cart...
          </span>
        ) : isOutOfStock ? (
          'Out of Stock'
        ) : (
          `Add to Cart ${price ? `- $${price.toFixed(2)}` : ''}`
        )}
      </button>

      {/* Success Message */}
      {success && (
        <div className="mt-3 p-2 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-sm text-center animate-fadeIn">
          ✓ Added to cart! {productName && `${productName} `}has been added.
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-3 p-2 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm text-center animate-fadeIn">
          ⚠️ {error}
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}