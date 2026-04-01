'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

// Icons (no external packages)
const DashboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 9L12 3L21 9L12 15L3 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 12L12 14L15 12M12 14V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ProductsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 7L12 12L4 7M12 22V12M12 22L20 17M12 22L4 17M20 17V7M4 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const OrdersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6H21M16 10V6M8 10V6M7 3H17C18.1 3 19 3.9 19 5V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V5C5 3.9 5.9 3 7 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 13H15M9 17H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 21V19C17 16.8 15.2 15 13 15H5C2.8 15 1 16.8 1 19V21M9 11C11.2 11 13 9.2 13 7C13 4.8 11.2 3 9 3C6.8 3 5 4.8 5 7C5 9.2 6.8 11 9 11ZM23 21V19C22.9 16.9 21.4 15.2 19.5 15M15.5 3C17.4 3.1 18.9 4.8 19 7C18.9 9.1 17.4 10.8 15.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19.4 15.05C19.2 15.45 19.1 15.85 19.2 16.25L19.7 18.05C19.8 18.45 19.6 18.85 19.2 19.05L17.7 19.85C17.3 20.05 16.9 20 16.7 19.65L16.2 18.75C15.9 18.25 15.4 18.05 14.9 18.25L13.2 18.95C12.8 19.15 12.5 19.55 12.5 20.05V21.55C12.5 22.05 12.1 22.45 11.6 22.45H10.4C9.9 22.45 9.5 22.05 9.5 21.55V20.05C9.5 19.55 9.2 19.15 8.8 18.95L7.1 18.25C6.6 18.05 6.1 18.15 5.8 18.65L5.3 19.55C5.1 19.9 4.7 20 4.3 19.8L2.8 19C2.4 18.8 2.2 18.4 2.3 18L2.8 16.2C2.9 15.8 2.8 15.4 2.6 15L2.1 14.1C1.9 13.7 1.9 13.3 2.1 12.9L2.6 12C2.8 11.6 2.9 11.2 2.8 10.8L2.3 9C2.2 8.6 2.4 8.2 2.8 8L4.3 7.2C4.7 7 5.1 7.1 5.3 7.45L5.8 8.35C6.1 8.85 6.6 9.05 7.1 8.85L8.8 8.15C9.2 7.95 9.5 7.55 9.5 7.05V5.55C9.5 5.05 9.9 4.65 10.4 4.65H11.6C12.1 4.65 12.5 5.05 12.5 5.55V7.05C12.5 7.55 12.8 7.95 13.2 8.15L14.9 8.85C15.4 9.05 15.9 8.95 16.2 8.45L16.7 7.55C16.9 7.2 17.3 7.1 17.7 7.3L19.2 8.1C19.6 8.3 19.8 8.7 19.7 9.1L19.2 10.9C19.1 11.3 19.2 11.7 19.4 12.1L19.9 13C20.1 13.4 20.1 13.8 19.9 14.2L19.4 15.05Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 9L12 3L21 9L12 15L3 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 12L12 14L15 12M12 14V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LogoutIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9M16 17L21 12M21 12L16 7M21 12H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

interface SidebarLink {
  href: string;
  label: string;
  icon: React.ComponentType;
  adminOnly?: boolean;
}

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const links: SidebarLink[] = [
    { href: '/dashboard', label: 'Dashboard', icon: DashboardIcon },
    { href: '/dashboard/products', label: 'Products', icon: ProductsIcon },
    { href: '/dashboard/orders', label: 'Orders', icon: OrdersIcon },
    { href: '/dashboard/users', label: 'Users', icon: UsersIcon, adminOnly: true },
    { href: '/dashboard/settings', label: 'Settings', icon: SettingsIcon, adminOnly: true },
  ];

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
      });
      
      if (res.ok) {
        router.push('/');
        router.refresh();
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {!isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50
          bg-black/40 backdrop-blur-xl border-r border-white/20
          transition-all duration-300 ease-in-out
          h-screen overflow-y-auto
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="p-4 border-b border-white/20">
            <div className="flex items-center justify-between">
              {!isCollapsed && (
                <Link href="/dashboard" className="text-xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Admin Panel
                </Link>
              )}
              {isCollapsed && (
                <Link href="/dashboard" className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mx-auto">
                  A
                </Link>
              )}
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-lg hover:bg-white/10 transition-all hidden md:block"
                aria-label="Toggle sidebar"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d={isCollapsed ? "M13 5L20 12L13 19M4 5L11 12L4 19" : "M11 5L4 12L11 19M20 5L13 12L20 19"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 py-6 space-y-2">
            {links.map((link) => {
              // Skip admin-only links if not admin (but we assume user is admin in dashboard)
              const Icon = link.icon;
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    flex items-center gap-3 mx-3 px-3 py-3 rounded-lg
                    transition-all duration-200
                    ${isActive(link.href)
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                    }
                    ${isCollapsed ? 'justify-center' : ''}
                  `}
                  title={isCollapsed ? link.label : undefined}
                >
                  <Icon />
                  {!isCollapsed && (
                    <span className="text-sm font-medium">{link.label}</span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Footer Links */}
          <div className="p-4 border-t border-white/20 space-y-2">
            <Link
              href="/"
              className={`
                flex items-center gap-3 px-3 py-3 rounded-lg
                transition-all duration-200
                text-white/70 hover:text-white hover:bg-white/10
                ${isCollapsed ? 'justify-center' : ''}
              `}
              title={isCollapsed ? 'Go to Website' : undefined}
            >
              <HomeIcon />
              {!isCollapsed && <span className="text-sm font-medium">Go to Website</span>}
            </Link>

            <button
              onClick={handleLogout}
              className={`
                flex items-center gap-3 w-full px-3 py-3 rounded-lg
                transition-all duration-200
                text-white/70 hover:text-white hover:bg-white/10
                ${isCollapsed ? 'justify-center' : ''}
              `}
              title={isCollapsed ? 'Logout' : undefined}
            >
              <LogoutIcon />
              {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
            </button>
          </div>

          {/* Version Info */}
          {!isCollapsed && (
            <div className="p-4 text-center text-xs text-white/40 border-t border-white/20">
              <p>Precious Stones Factory</p>
              <p>v1.0.0</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}