'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface CheckoutButtonProps {
  total: number;
  disabled?: boolean;
  className?: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  showAddressForm?: boolean;
}

export default function CheckoutButton({
  total,
  disabled = false,
  className = '',
  onSuccess,
  onError,
  showAddressForm = true,
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAddress, setShowAddress] = useState(false);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const router = useRouter();

  const handleCheckout = async () => {
    if (showAddressForm && !showAddress) {
      setShowAddress(true);
      return;
    }

    // Validate address if required
    if (showAddressForm && (!address.trim() || !city.trim())) {
      setError('Please enter your shipping address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Prepare checkout data
      const checkoutData = {
        shippingAddress: showAddressForm ? {
          address: address.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
          phone: phone.trim(),
        } : null,
      };

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(checkoutData),
      });

      const data = await res.json();

      if (res.ok) {
        // Show success message
        if (onSuccess) {
          onSuccess();
        }
        
        // Redirect to success page or home
        if (data.orderId) {
          router.push(`/order-success?orderId=${data.orderId}`);
        } else {
          router.push('/');
        }
        
        router.refresh();
      } else {
        setError(data.error || 'Checkout failed. Please try again.');
        if (onError) {
          onError(data.error || 'Checkout failed');
        }
        
        // If unauthorized, redirect to login
        if (res.status === 401) {
          setTimeout(() => {
            router.push('/login');
          }, 2000);
        }
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setError('Network error. Please check your connection and try again.');
      if (onError) {
        onError('Network error');
      }
    } finally {
      setLoading(false);
    }
  };

  const resetAddressForm = () => {
    setShowAddress(false);
    setAddress('');
    setCity('');
    setPostalCode('');
    setPhone('');
    setError('');
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Address Form */}
      {showAddressForm && showAddress && (
        <div className="mb-4 p-4 bg-white/5 rounded-lg border border-white/10">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white font-medium">Shipping Address</h3>
            <button
              onClick={resetAddressForm}
              className="text-sm text-white/50 hover:text-white/80 transition-colors"
            >
              Cancel
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-white/60 mb-1">Street Address *</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="123 Main St"
                className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
                autoFocus
              />
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-1">City *</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="New York"
                className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-white/60 mb-1">Postal Code</label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10001"
                  className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-sm text-white/60 mb-1">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 234 567 8900"
                  className="w-full p-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        disabled={disabled || loading || total <= 0}
        className={`
          w-full py-3 px-6 rounded-full font-bold text-white
          transition-all duration-300 transform hover:scale-105
          focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-transparent
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
          ${total > 0 && !disabled && !loading
            ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-[0_0_20px_rgba(0,255,0,0.5)]'
            : 'bg-gray-500 cursor-not-allowed'
          }
        `}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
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
            Processing Order...
          </span>
        ) : showAddressForm && showAddress ? (
          `Place Order - $${total.toFixed(2)}`
        ) : total > 0 ? (
          `Proceed to Checkout - $${total.toFixed(2)}`
        ) : (
          'Cart is Empty'
        )}
      </button>

      {/* Error Message */}
      {error && (
        <div className="mt-3 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm animate-fadeIn">
          <div className="flex items-start gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="flex-shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
              <line x1="12" y1="8" x2="12" y2="12" strokeWidth="1.5"/>
              <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="1.5"/>
            </svg>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Order Summary Note */}
      {!showAddressForm && !loading && total > 0 && (
        <div className="mt-3 text-center text-xs text-white/40">
          <p>By placing your order, you agree to our Terms of Service</p>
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