/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import StarsBackground from '@/components/ui/stars';
import Navbar from '@/components/dashboard/navbar';

// Initialize font
const inter = Inter({ subsets: ['latin'] });

// Metadata for SEO
export const metadata: Metadata = {
  title: {
    default: 'Precious Stones Factory',
    template: '%s | Precious Stones Factory',
  },
  description: 'Exquisite gemstones and jewelry crafted with centuries of tradition. Discover the finest precious stones for healing, beauty, and spiritual growth.',
  keywords: ['gemstones', 'precious stones', 'jewelry', 'healing crystals', 'amethyst', 'ruby', 'sapphire', 'emerald'],
  authors: [{ name: 'Hafiz Sajid Syed' }],
  creator: 'Hafiz Sajid Syed',
  publisher: 'Precious Stones Factory',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Precious Stones Factory',
    description: 'Exquisite gemstones and jewelry crafted with centuries of tradition.',
    url: 'https://preciousstones.com',
    siteName: 'Precious Stones Factory',
    images: [
      {
        url: 'https://preciousstones.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Precious Stones Factory',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Precious Stones Factory',
    description: 'Exquisite gemstones and jewelry crafted with centuries of tradition.',
    images: ['https://preciousstones.com/twitter-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {/* Stars Background Animation */}
        <StarsBackground count={120} />
        
        {/* Main Content */}
        <div className="relative z-10 min-h-screen">
          {/* Bismillah Banner */}
          <div className="text-center py-2 bg-black/30 backdrop-blur-sm border-b border-white/10">
            <p className="text-lg md:text-xl font-arabic font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="text-xs text-white/40 mt-1">In the name of Allah, the Most Gracious, the Most Merciful</p>
          </div>
          
          {/* Navigation Bar */}
          <Navbar />
          
          {/* Page Content */}
          <main className="container mx-auto px-4 py-8 md:py-12">
            {children}
          </main>
          
          {/* Footer */}
          <footer className="bg-black/30 backdrop-blur-sm border-t border-white/10 mt-auto">
            <div className="container mx-auto px-4 py-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* About Column */}
                <div>
                  <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                    Precious Stones
                  </h3>
                  <p className="text-white/60 text-sm">
                    Exquisite gemstones and jewelry crafted with centuries of tradition and passion.
                  </p>
                </div>
                
                {/* Quick Links */}
                <div>
                  <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
                  <ul className="space-y-2 text-sm">
                    <li><a href="/" className="text-white/60 hover:text-pink-400 transition-colors">Home</a></li>
                    <li><a href="/products" className="text-white/60 hover:text-pink-400 transition-colors">Products</a></li>
                    <li><a href="/about" className="text-white/60 hover:text-pink-400 transition-colors">About Us</a></li>
                    <li><a href="/contact" className="text-white/60 hover:text-pink-400 transition-colors">Contact</a></li>
                  </ul>
                </div>
                
                {/* Support */}
                <div>
                  <h3 className="text-lg font-bold mb-4 text-white">Support</h3>
                  <ul className="space-y-2 text-sm">
                    <li><a href="/faq" className="text-white/60 hover:text-pink-400 transition-colors">FAQ</a></li>
                    <li><a href="/shipping" className="text-white/60 hover:text-pink-400 transition-colors">Shipping Info</a></li>
                    <li><a href="/returns" className="text-white/60 hover:text-pink-400 transition-colors">Returns</a></li>
                    <li><a href="/privacy" className="text-white/60 hover:text-pink-400 transition-colors">Privacy Policy</a></li>
                  </ul>
                </div>
                
                {/* Contact */}
                <div>
                  <h3 className="text-lg font-bold mb-4 text-white">Contact Us</h3>
                  <ul className="space-y-2 text-sm text-white/60">
                    <li className="flex items-center gap-2">
                      <span>📧</span>
                      <a href="mailto:hafiz.sajid.syed@gmail.com" className="hover:text-pink-400 transition-colors">
                        hafiz.sajid.syed@gmail.com
                      </a>
                    </li>
                    <li className="flex items-center gap-2">
                      <span>📞</span>
                      <a href="tel:+15551234567" className="hover:text-pink-400 transition-colors">
                        +1 (555) 123-4567
                      </a>
                    </li>
                    <li className="flex items-center gap-2">
                      <span>📍</span>
                      <span>123 Gemstone Avenue, Jewel City, 12345</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              {/* Copyright */}
              <div className="border-t border-white/10 mt-8 pt-6 text-center text-white/40 text-sm">
                <p>© {new Date().getFullYear()} Precious Stones Factory. All rights reserved.</p>
                <p className="mt-1">Administered by Hafiz Sajid Syed</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}