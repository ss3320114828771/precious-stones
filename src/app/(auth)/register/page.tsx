'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate passwords match
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Validate password length
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect to login page on success
        router.push('/login?registered=true');
      } else {
        setError(data.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Register error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="mt-2 text-white/60">
            Join us and discover exquisite gemstones
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm animate-fadeIn">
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

          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white/60 mb-2">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              placeholder="John Doe"
              disabled={loading}
            />
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white/60 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              placeholder="you@example.com"
              disabled={loading}
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white/60 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              placeholder="••••••••"
              disabled={loading}
            />
            <p className="mt-1 text-xs text-white/40">
              Must be at least 6 characters
            </p>
          </div>

          {/* Confirm Password Field */}
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/60 mb-2">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              required
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              placeholder="••••••••"
              disabled={loading}
            />
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="terms"
              required
              className="mt-1 w-4 h-4 rounded bg-white/10 border-white/20 text-pink-500 focus:ring-pink-500"
            />
            <label htmlFor="terms" className="text-sm text-white/60">
              I agree to the{' '}
              <Link href="/terms" className="text-pink-400 hover:text-pink-300">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-pink-400 hover:text-pink-300">
                Privacy Policy
              </Link>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Creating Account...
              </span>
            ) : (
              'Sign Up'
            )}
          </button>

          {/* Benefits Section */}
          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <p className="text-xs text-white/40 text-center mb-3">Why join us?</p>
            <div className="grid grid-cols-2 gap-3 text-xs text-white/60">
              <div className="flex items-center gap-2">
                <span className="text-pink-400">✓</span>
                <span>Exclusive offers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-pink-400">✓</span>
                <span>Order tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-pink-400">✓</span>
                <span>Wishlist</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-pink-400">✓</span>
                <span>Fast checkout</span>
              </div>
            </div>
          </div>
        </form>

        {/* Login Link */}
        <p className="text-center text-white/60">
          Already have an account?{' '}
          <Link
            href="/login"
            className="text-pink-400 hover:text-pink-300 font-semibold transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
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