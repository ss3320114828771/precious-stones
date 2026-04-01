'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        // Reset success message after 5 seconds
        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Have questions about our gemstones or need assistance? We&apos;d love to hear from you.
          Fill out the form below and we&apos;ll respond within 24 hours.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

          {/* Success Message */}
          {status === 'success' && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 animate-fadeIn">
              <div className="flex items-start gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="flex-shrink-0 mt-0.5">
                  <path d="M20 6L9 17L4 12" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>✓ Thank you for your message! We&apos;ll get back to you soon.</span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {status === 'error' && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 animate-fadeIn">
              <div className="flex items-start gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="flex-shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
                  <line x1="12" y1="8" x2="12" y2="12" strokeWidth="1.5"/>
                  <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="1.5"/>
                </svg>
                <span>⚠️ {errorMessage}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white/60 mb-2">
                Full Name *
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
                placeholder="John Doe"
                required
                disabled={status === 'loading'}
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/60 mb-2">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
                placeholder="you@example.com"
                required
                disabled={status === 'loading'}
              />
            </div>

            {/* Subject Field */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-white/60 mb-2">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
                placeholder="Product Inquiry, Order Support, etc."
                disabled={status === 'loading'}
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-white/60 mb-2">
                Message *
              </label>
              <textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
                rows={5}
                placeholder="Tell us how we can help you..."
                required
                disabled={status === 'loading'}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              {status === 'loading' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </span>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          {/* Contact Info Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            
            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-pink-400">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" strokeWidth="1.5"/>
                    <circle cx="12" cy="9" r="3" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold mb-1">Visit Us</p>
                  <p className="text-white/60 text-sm">
                    123 Gemstone Avenue<br />
                    Jewel City, 12345<br />
                    United States
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-pink-400">
                    <path d="M22 6L12 13L2 6M22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6M22 6L2 6" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold mb-1">Email Us</p>
                  <a href="mailto:hafiz.sajid.syed@gmail.com" className="text-pink-400 text-sm hover:underline">
                    hafiz.sajid.syed@gmail.com
                  </a>
                  <p className="text-white/40 text-xs mt-1">Support inquiries</p>
                  <a href="mailto:support@preciousstones.com" className="text-white/60 text-sm hover:text-pink-400 transition-colors block">
                    support@preciousstones.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-pink-400">
                    <path d="M3 5H21V19H3V5Z" strokeWidth="1.5"/>
                    <path d="M3 5L12 12L21 5" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold mb-1">Call Us</p>
                  <a href="tel:+15551234567" className="text-white/60 text-sm hover:text-pink-400 transition-colors">
                    +1 (555) 123-4567
                  </a>
                  <p className="text-white/40 text-xs mt-1">Mon-Fri, 9am-6pm EST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Business Hours</h2>
            <div className="space-y-2 text-white/70">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span>9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Quick Links</h2>
            <div className="space-y-2">
              <Link href="/products" className="block text-white/60 hover:text-pink-400 transition-colors">
                → Browse Our Collection
              </Link>
              <Link href="/about" className="block text-white/60 hover:text-pink-400 transition-colors">
                → About Us
              </Link>
              <Link href="/directions" className="block text-white/60 hover:text-pink-400 transition-colors">
                → Directions & Map
              </Link>
              <Link href="/faq" className="block text-white/60 hover:text-pink-400 transition-colors">
                → FAQ
              </Link>
            </div>
          </div>

          {/* Social Media */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Follow Us</h2>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500/20 transition-all">
                <span className="text-xl">📘</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500/20 transition-all">
                <span className="text-xl">📷</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500/20 transition-all">
                <span className="text-xl">🐦</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500/20 transition-all">
                <span className="text-xl">💎</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-12">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-center">Find Us</h2>
          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden bg-white/5">
            {/* Google Maps Embed - Replace with your actual location */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316f7c7f8f%3A0x6b8f2e7c5e8f5e6f!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1645123456789!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
              title="Store Location"
            />
          </div>
          <p className="text-center text-white/40 text-sm mt-4">
            123 Gemstone Avenue, Jewel City, 12345
          </p>
        </div>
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