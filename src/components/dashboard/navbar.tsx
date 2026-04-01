'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

// Simple menu icon (no external packages)
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 16.5C15.9 16.5 15 17.4 15 18.5C15 19.6 15.9 20.5 17 20.5C18.1 20.5 19 19.6 19 18.5C19 17.4 18.1 16.5 17 16.5ZM9 18.5C9 19.6 8.1 20.5 7 20.5C5.9 20.5 5 19.6 5 18.5C5 17.4 5.9 16.5 7 16.5C8.1 16.5 9 17.4 9 18.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 21V19C20 16.8 18.2 15 16 15H8C5.8 15 4 16.8 4 19V21M12 11C14.2 11 16 9.2 16 7C16 4.8 14.2 3 12 3C9.8 3 8 4.8 8 7C8 9.2 9.8 11 12 11Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const LogoutIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9M16 17L21 12M21 12L16 7M21 12H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

interface User {
  id: string;
  email: string;
  name?: string | null;
  role: string;
}

interface NavLink {
  href: string;
  label: string;
  icon?: React.ComponentType;
  badge?: number;
  onClick?: () => void;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();
  const router = useRouter();

  // Fetch user and cart data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch user
        const userRes = await fetch('/api/auth/me');
        if (userRes.ok) {
          const userData = await userRes.json();
          setUser(userData.user);
        }

        // Fetch cart count
        const cartRes = await fetch('/api/cart/count');
        if (cartRes.ok) {
          const cartData = await cartRes.json();
          setCartCount(cartData.count || 0);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
      });
      
      if (res.ok) {
        setUser(null);
        setCartCount(0);
        router.push('/');
        router.refresh();
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Navigation links with proper typing
  const publicLinks: NavLink[] = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/directions', label: 'Directions' },
  ];

  const authLinks: NavLink[] = [
    { href: '/cart', label: 'Cart', icon: CartIcon, badge: cartCount },
  ];

  const userLinks: NavLink[] = user
    ? [
        { href: '/profile', label: 'Profile', icon: UserIcon },
        { href: '#', label: 'Logout', icon: LogoutIcon, onClick: handleLogout },
      ]
    : [
        { href: '/login', label: 'Login' },
        { href: '/register', label: 'Register' },
      ];

  // Admin links
  const adminLinks: NavLink[] = user?.role === 'ADMIN'
    ? [{ href: '/dashboard', label: 'Dashboard' }]
    : [];

  const allLinks: NavLink[] = [...publicLinks, ...adminLinks, ...authLinks, ...userLinks];

  const isActive = (href: string) => {
    if (href === '#') return false;
    if (href === '/') return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-black/30 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent hover:scale-105 transition-transform"
            >
              Precious Stones
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {allLinks.map((link) => (
              <div key={link.href}>
                {link.onClick ? (
                  <button
                    onClick={link.onClick}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-[0_0_10px_#ff00cc] hover:scale-105 text-white hover:bg-white/10"
                  >
                    {link.icon && <link.icon />}
                    {link.label}
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-[0_0_10px_#ff00cc] hover:scale-105 ${
                      isActive(link.href)
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    {link.icon && <link.icon />}
                    {link.label}
                    {link.badge !== undefined && link.badge > 0 && (
                      <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                        {link.badge > 99 ? '99+' : link.badge}
                      </span>
                    )}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <Link
              href="/cart"
              className="relative mr-4 p-2 text-white hover:text-pink-400 transition-colors"
            >
              <CartIcon />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none p-2 hover:bg-white/10 rounded-lg transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <div className="flex flex-col space-y-2">
              {allLinks.map((link) => (
                <div key={link.href}>
                  {link.onClick ? (
                    <button
                      onClick={() => {
                        link.onClick?.();
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 text-white hover:bg-white/10"
                    >
                      {link.icon && <link.icon />}
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                        isActive(link.href)
                          ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      {link.icon && <link.icon />}
                      {link.label}
                      {link.badge !== undefined && link.badge > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                          {link.badge > 99 ? '99+' : link.badge}
                        </span>
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}