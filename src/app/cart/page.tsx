import { prisma } from '@/lib/db';
import { getUserFromSession } from '@/lib/auth';
import Link from 'next/link';
import Image from 'next/image';
import CartItem from '@/components/ui/cart-item';
import CheckoutButton from '@/components/ui/checkout-button';

interface CartItemType {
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

interface CartWithItems {
  id: string;
  userId: string;
  updatedAt: Date;
  items: CartItemType[];
}

export default async function CartPage() {
  const user = await getUserFromSession();

  // If not logged in, show login prompt
  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
            <svg
              className="w-20 h-20 mx-auto mb-4 text-white/40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 16.5C15.9 16.5 15 17.4 15 18.5C15 19.6 15.9 20.5 17 20.5C18.1 20.5 19 19.6 19 18.5C19 17.4 18.1 16.5 17 16.5ZM9 18.5C9 19.6 8.1 20.5 7 20.5C5.9 20.5 5 19.6 5 18.5C5 17.4 5.9 16.5 7 16.5C8.1 16.5 9 17.4 9 18.5Z"
                strokeWidth="1.5"
              />
            </svg>
            <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
            <p className="text-white/60 mb-6">
              Please login to view and manage your cart
            </p>
            <Link
              href="/login"
              className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
            >
              Login to Continue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Get user's cart with items
  const cart = await prisma.cart.findUnique({
    where: { userId: user.id },
    include: {
      items: {
        include: {
          product: true,
        },
        // Remove orderBy if createdAt doesn't exist, or use a field that exists
        // If you want to order by something, use a field that exists in your CartItem model
        // For now, we'll remove ordering to avoid the error
      },
    },
  }) as CartWithItems | null;

  // If cart is empty
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
            <svg
              className="w-20 h-20 mx-auto mb-4 text-white/40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 16.5C15.9 16.5 15 17.4 15 18.5C15 19.6 15.9 20.5 17 20.5C18.1 20.5 19 19.6 19 18.5C19 17.4 18.1 16.5 17 16.5ZM9 18.5C9 19.6 8.1 20.5 7 20.5C5.9 20.5 5 19.6 5 18.5C5 17.4 5.9 16.5 7 16.5C8.1 16.5 9 17.4 9 18.5Z"
                strokeWidth="1.5"
              />
            </svg>
            <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
            <p className="text-white/60 mb-6">
              Looks like you haven&apos;t added any items to your cart yet.
            </p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Calculate totals
  const subtotal = cart.items.reduce(
    (sum: number, item: CartItemType) => sum + item.product.price * item.quantity,
    0
  );
  
  const shippingCost = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + shippingCost + tax;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item: CartItemType) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            {/* Summary Details */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-white/60">Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Shipping</span>
                <span className="text-white">
                  {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Tax (5%)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              
              {shippingCost === 0 && (
                <div className="text-green-400 text-sm flex items-center gap-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M20 6L9 17L4 12" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  You&apos;ve earned free shipping!
                </div>
              )}
            </div>

            {/* Total */}
            <div className="border-t border-white/20 pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-pink-400">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <CheckoutButton total={total} />

            {/* Payment Methods */}
            <div className="mt-6 text-center">
              <p className="text-xs text-white/40 mb-3">Secure payment methods</p>
              <div className="flex justify-center gap-2">
                <span className="text-xl">💳</span>
                <span className="text-xl">💎</span>
                <span className="text-xl">🏦</span>
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="mt-4 text-center">
              <Link
                href="/products"
                className="text-sm text-pink-400 hover:text-pink-300 transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Products Section */}
      {cart.items.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cart.items.slice(0, 4).map((item: CartItemType) => (
              <Link
                key={item.product.id}
                href={`/products/${item.product.id}`}
                className="group bg-white/10 backdrop-blur-lg rounded-xl p-4 hover:scale-105 transition-all"
              >
                <div className="relative h-32 mb-3 rounded-lg overflow-hidden">
                  <Image
                    src={item.product.imageUrl || '/placeholder.jpg'}
                    alt={item.product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <h3 className="font-semibold text-sm line-clamp-1">{item.product.name}</h3>
                <p className="text-pink-400 font-bold">${item.product.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Shipping Info */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm">
        <div className="bg-white/5 rounded-lg p-4">
          <div className="text-2xl mb-2">🚚</div>
          <p className="font-semibold">Free Shipping</p>
          <p className="text-white/40 text-xs">On orders over $100</p>
        </div>
        <div className="bg-white/5 rounded-lg p-4">
          <div className="text-2xl mb-2">🔄</div>
          <p className="font-semibold">30-Day Returns</p>
          <p className="text-white/40 text-xs">Hassle-free returns</p>
        </div>
        <div className="bg-white/5 rounded-lg p-4">
          <div className="text-2xl mb-2">💎</div>
          <p className="font-semibold">Authentic Stones</p>
          <p className="text-white/40 text-xs">100% genuine gemstones</p>
        </div>
      </div>
    </div>
  );
}