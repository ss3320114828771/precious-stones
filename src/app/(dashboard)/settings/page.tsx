'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Settings {
  siteName: string;
  siteDescription: string;
  adminEmail: string;
  contactEmail: string;
  phone: string;
  address: string;
  shippingCost: number;
  freeShippingThreshold: number;
  currency: string;
  taxRate: number;
  maintenanceMode: boolean;
  allowGuestCheckout: boolean;
}

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  
  const [settings, setSettings] = useState<Settings>({
    siteName: 'Precious Stones Factory',
    siteDescription: 'Exquisite gemstones and jewelry',
    adminEmail: 'hafiz.sajid.syed@gmail.com',
    contactEmail: 'support@preciousstones.com',
    phone: '+1 (555) 123-4567',
    address: '123 Gemstone Avenue, Jewel City, 12345',
    shippingCost: 10,
    freeShippingThreshold: 100,
    currency: 'USD',
    taxRate: 0,
    maintenanceMode: false,
    allowGuestCheckout: true,
  });

  // Fetch settings on mount
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/admin/settings');
        if (res.ok) {
          const data = await res.json();
          setSettings(data);
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setSuccess('Settings saved successfully!');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'store', label: 'Store', icon: '🏪' },
    { id: 'shipping', label: 'Shipping', icon: '📦' },
    { id: 'contact', label: 'Contact', icon: '📧' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-white/60">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-pink-400 hover:text-pink-300 transition-colors"
          >
            ← Back
          </Link>
          <h1 className="text-3xl font-bold">Settings</h1>
        </div>
        <p className="text-white/60 mt-1">Manage your store configuration</p>
      </div>

      {/* Success Message */}
      {success && (
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 animate-fadeIn">
          ✓ {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 animate-fadeIn">
          ⚠️ {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-white/10 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Settings Tab */}
        {activeTab === 'general' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Site Name
              </label>
              <input
                type="text"
                name="siteName"
                value={settings.siteName}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Site Description
              </label>
              <textarea
                name="siteDescription"
                value={settings.siteDescription}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Currency
              </label>
              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              >
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="PKR">PKR - Pakistani Rupee</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Tax Rate (%)
              </label>
              <input
                type="number"
                name="taxRate"
                value={settings.taxRate}
                onChange={handleNumberChange}
                step="0.1"
                min="0"
                max="100"
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
              <p className="text-xs text-white/40 mt-1">Set to 0 for no tax</p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-1">
                  Maintenance Mode
                </label>
                <p className="text-xs text-white/40">When enabled, only admins can access the site</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="maintenanceMode"
                  checked={settings.maintenanceMode}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-1">
                  Allow Guest Checkout
                </label>
                <p className="text-xs text-white/40">Customers can checkout without creating an account</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="allowGuestCheckout"
                  checked={settings.allowGuestCheckout}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
              </label>
            </div>
          </div>
        )}

        {/* Store Settings Tab */}
        {activeTab === 'store' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Admin Email
              </label>
              <input
                type="email"
                name="adminEmail"
                value={settings.adminEmail}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
              <p className="text-xs text-white/40 mt-1">Receives order notifications and alerts</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Contact Email
              </label>
              <input
                type="email"
                name="contactEmail"
                value={settings.contactEmail}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
              <p className="text-xs text-white/40 mt-1">Displayed on contact page for customers</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Store Address
              </label>
              <textarea
                name="address"
                value={settings.address}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        )}

        {/* Shipping Settings Tab */}
        {activeTab === 'shipping' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Standard Shipping Cost ($)
              </label>
              <input
                type="number"
                name="shippingCost"
                value={settings.shippingCost}
                onChange={handleNumberChange}
                step="0.01"
                min="0"
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Free Shipping Threshold ($)
              </label>
              <input
                type="number"
                name="freeShippingThreshold"
                value={settings.freeShippingThreshold}
                onChange={handleNumberChange}
                step="0.01"
                min="0"
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:border-pink-500 focus:outline-none transition-colors"
              />
              <p className="text-xs text-white/40 mt-1">Orders above this amount get free shipping. Set to 0 to disable free shipping.</p>
            </div>

            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Shipping Preview</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Order Total:</span>
                  <span>$50.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Shipping:</span>
                  <span>${settings.shippingCost.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/10 pt-2 mt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${(50 + settings.shippingCost).toFixed(2)}</span>
                  </div>
                </div>
                {settings.freeShippingThreshold > 0 && (
                  <p className="text-green-400 text-xs mt-2">
                    Free shipping on orders over ${settings.freeShippingThreshold}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Contact Settings Tab */}
        {activeTab === 'contact' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Admin Name
              </label>
              <input
                type="text"
                value="Hafiz Sajid Syed"
                disabled
                className="w-full px-4 py-2 rounded-lg bg-white/5 text-white/60 border border-white/20 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">
                Admin Email
              </label>
              <input
                type="email"
                value={settings.adminEmail}
                disabled
                className="w-full px-4 py-2 rounded-lg bg-white/5 text-white/60 border border-white/20 cursor-not-allowed"
              />
              <p className="text-xs text-white/40 mt-1">Update in Store Settings</p>
            </div>

            <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-4">
              <h3 className="font-semibold text-pink-400 mb-2">📧 Email Configuration</h3>
              <p className="text-sm text-white/70 mb-2">
                To enable email notifications, set up your email provider in the .env.local file:
              </p>
              <code className="block bg-black/30 p-2 rounded text-xs text-white/80">
                RESEND_API_KEY=your_api_key_here
              </code>
              <p className="text-xs text-white/40 mt-2">
                Or configure Gmail SMTP with GMAIL_USER and GMAIL_APP_PASSWORD
              </p>
            </div>

            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="font-semibold mb-2">📞 Support Information</h3>
              <p className="text-sm text-white/70">For technical support or inquiries:</p>
              <p className="text-sm mt-2">
                <span className="text-white/60">Email:</span> {settings.adminEmail}
              </p>
              <p className="text-sm">
                <span className="text-white/60">Phone:</span> {settings.phone}
              </p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all disabled:opacity-50"
          >
            {saving ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </span>
            ) : (
              'Save All Settings'
            )}
          </button>
          
          <button
            type="button"
            onClick={() => router.refresh()}
            className="px-6 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-all"
          >
            Reset
          </button>
        </div>
      </form>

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