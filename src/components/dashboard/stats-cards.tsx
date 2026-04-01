/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useEffect, useState } from 'react';

// Icons (no external packages)
const ProductsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 7L12 12L4 7M12 22V12M12 22L20 17M12 22L4 17M20 17V7M4 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const OrdersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6H21M16 10V6M8 10V6M7 3H17C18.1 3 19 3.9 19 5V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V5C5 3.9 5.9 3 7 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 13H15M9 17H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 21V19C17 16.8 15.2 15 13 15H5C2.8 15 1 16.8 1 19V21M9 11C11.2 11 13 9.2 13 7C13 4.8 11.2 3 9 3C6.8 3 5 4.8 5 7C5 9.2 6.8 11 9 11ZM23 21V19C22.9 16.9 21.4 15.2 19.5 15M15.5 3C17.4 3.1 18.9 4.8 19 7C18.9 9.1 17.4 10.8 15.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RevenueIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2V4M12 20V22M4 12H2M6.5 6.5L5 5M17.5 6.5L19 5M6.5 17.5L5 19M17.5 17.5L19 19M22 12H20M18 12C18 15.3 15.3 18 12 18C8.7 18 6 15.3 6 12C6 8.7 8.7 6 12 6C15.3 6 18 8.7 18 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 6L13.5 15.5L8.5 10.5L1 18M23 6H17M23 6V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TrendingDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 18L13.5 8.5L8.5 13.5L1 6M23 18H17M23 18V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

interface StatCard {
  title: string;
  value: number | string;
  icon: React.ComponentType;
  color: string;
  change?: number;
  prefix?: string;
  suffix?: string;
}

interface StatsCardsProps {
  stats?: StatCard[];
  loading?: boolean;
}

export default function StatsCards({ stats: propStats, loading = false }: StatsCardsProps) {
  const [stats, setStats] = useState<StatCard[]>([]);
  const [isLoading, setIsLoading] = useState(loading);

  // Default stats if none provided
  const defaultStats: StatCard[] = [
    {
      title: 'Total Products',
      value: 0,
      icon: ProductsIcon,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Total Orders',
      value: 0,
      icon: OrdersIcon,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Total Users',
      value: 0,
      icon: UsersIcon,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Total Revenue',
      value: 0,
      icon: RevenueIcon,
      color: 'from-yellow-500 to-orange-500',
      prefix: '$',
    },
  ];

  // Fetch stats from API if not provided
  useEffect(() => {
    if (propStats) {
      setStats(propStats);
      setIsLoading(false);
      return;
    }

    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('/api/dashboard/stats');
        if (res.ok) {
          const data = await res.json();
          setStats([
            {
              title: 'Total Products',
              value: data.totalProducts || 0,
              icon: ProductsIcon,
              color: 'from-blue-500 to-cyan-500',
              change: data.productChange,
            },
            {
              title: 'Total Orders',
              value: data.totalOrders || 0,
              icon: OrdersIcon,
              color: 'from-green-500 to-emerald-500',
              change: data.orderChange,
            },
            {
              title: 'Total Users',
              value: data.totalUsers || 0,
              icon: UsersIcon,
              color: 'from-purple-500 to-pink-500',
              change: data.userChange,
            },
            {
              title: 'Total Revenue',
              value: data.totalRevenue || 0,
              icon: RevenueIcon,
              color: 'from-yellow-500 to-orange-500',
              prefix: '$',
              change: data.revenueChange,
            },
          ]);
        } else {
          setStats(defaultStats);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats(defaultStats);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [propStats]);

  // Format value with prefix/suffix
  const formatValue = (value: number | string, prefix?: string, suffix?: string) => {
    let formattedValue = value;
    
    if (typeof value === 'number') {
      // Format large numbers
      if (value >= 1000000) {
        formattedValue = (value / 1000000).toFixed(1) + 'M';
      } else if (value >= 1000) {
        formattedValue = (value / 1000).toFixed(1) + 'K';
      } else {
        formattedValue = value.toLocaleString();
      }
    }
    
    if (prefix) return `${prefix}${formattedValue}`;
    if (suffix) return `${formattedValue}${suffix}`;
    return formattedValue;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 animate-pulse"
          >
            <div className="h-4 bg-white/20 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-white/20 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    // eslint-disable-next-line react/jsx-no-comment-textnodes
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      {stats.map((stat, _index) => {
        const Icon = stat.icon;
        const isPositiveChange = stat.change && stat.change > 0;
        const isNegativeChange = stat.change && stat.change < 0;
        
        return (
          <div
            key={stat.title}
            className="group relative bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,204,0.3)] overflow-hidden"
          >
            {/* Animated background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
            
            {/* Icon */}
            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} text-white mb-4`}>
              <Icon />
            </div>
            
            {/* Title */}
            <h3 className="text-sm font-medium text-white/60 mb-1">{stat.title}</h3>
            
            {/* Value */}
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-white">
                {formatValue(stat.value, stat.prefix, stat.suffix)}
              </p>
              
              {/* Change indicator */}
              {stat.change !== undefined && stat.change !== 0 && (
                <div className={`flex items-center gap-1 text-xs ${
                  isPositiveChange ? 'text-green-400' : 'text-red-400'
                }`}>
                  {isPositiveChange ? <TrendingUpIcon /> : <TrendingDownIcon />}
                  <span>{Math.abs(stat.change)}%</span>
                </div>
              )}
            </div>
            
            {/* Animated border on hover */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
          </div>
        );
      })}
    </div>
  );
}