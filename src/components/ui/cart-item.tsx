'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string | null;
    stock: number;
  };
}

interface CartItemProps {
  item: CartItem;
  onUpdate?: () => void;
  onRemove?: () => void;
  readonly?: boolean;
}

export default function CartItem({ 
  item, 
  onUpdate, 
  onRemove, 
  readonly = false 
}: CartItemProps) {
  const [quantity, setQuantity] = useState(item.quantity);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const subtotal = item.product.price * quantity;

  const updateQuantity = async (newQuantity: number) => {
    if (newQuantity < 1) return;
    if (newQuantity > item.product.stock) {
      setError(`Only ${item.product.stock} items available`);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/cart', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cartItemId: item.id,
          quantity: newQuantity,
        }),
      });

      if (res.ok) {
        setQuantity(newQuantity);
        if (onUpdate) onUpdate();
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to update quantity');
      }
    } catch (error) {
      console.error('Update cart error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async () => {
    if (!confirm('Remove this item from cart?')) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/cart', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cartItemId: item.id,
        }),
      });

      if (res.ok) {
        if (onRemove) onRemove();
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to remove item');
      }
    } catch (error) {
      console.error('Remove cart error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const increaseQuantity = () => {
    if (quantity < item.product.stock) {
      updateQuantity(quantity + 1);
    } else {
      setError(`Only ${item.product.stock} items available`);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      updateQuantity(quantity - 1);
    }
  };

  return (
    <div className={`bg-white/10 backdrop-blur-lg rounded-xl p-4 mb-4 transition-all duration-300 ${loading ? 'opacity-50' : ''}`}>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Product Image */}
        <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden bg-white/5">
            {item.product.imageUrl ? (
              <Image
                src={item.product.imageUrl}
                alt={item.product.name}
                fill
                className="object-cover hover:scale-110 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/40">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 7L12 12L4 7M12 22V12M12 22L20 17M12 22L4 17M20 17V7M4 7V17" strokeWidth="1.5"/>
                </svg>
              </div>
            )}
          </div>
        </Link>

        {/* Product Details */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div>
              <Link href={`/products/${item.product.id}`}>
                <h3 className="text-lg font-semibold text-white hover:text-pink-400 transition-colors">
                  {item.product.name}
                </h3>
              </Link>
              <p className="text-pink-400 font-bold text-xl mt-1">
                ${item.product.price.toFixed(2)}
              </p>
              {item.product.stock < 10 && item.product.stock > 0 && (
                <p className="text-yellow-400 text-sm mt-1">
                  Only {item.product.stock} left!
                </p>
              )}
            </div>

            {/* Subtotal */}
            <div className="text-right">
              <p className="text-white/60 text-sm">Subtotal</p>
              <p className="text-white font-bold text-xl">
                ${subtotal.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Quantity Selector & Actions */}
          {!readonly ? (
            <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <span className="text-white/60 text-sm">Quantity:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={decreaseQuantity}
                    disabled={loading || quantity <= 1}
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
                    disabled={loading || quantity >= item.product.stock}
                    className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="text-white/40 text-sm">
                  (Max {item.product.stock})
                </span>
              </div>

              <button
                onClick={removeItem}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all disabled:opacity-50"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M3 6H21M19 6V20C19 21.1 18.1 22 17 22H7C5.9 22 5 21.1 5 20V6M8 6V4C8 2.9 8.9 2 10 2H14C15.1 2 16 2.9 16 4V6M10 11V17M14 11V17" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Remove
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
              <span className="text-white/60 text-sm">Quantity: {quantity}</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-3 p-2 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm animate-fadeIn">
              ⚠️ {error}
            </div>
          )}
        </div>
      </div>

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