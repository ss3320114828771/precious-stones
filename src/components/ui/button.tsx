'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'warning' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  glow?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  icon,
  iconPosition = 'left',
  rounded = 'full',
  glow = true,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  // Variant styles
  const variants = {
    primary: 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-[0_0_20px_rgba(255,0,204,0.5)]',
    secondary: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-[0_0_20px_rgba(0,150,255,0.5)]',
    outline: 'border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-[0_0_20px_rgba(0,255,0,0.5)]',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-[0_0_20px_rgba(255,255,0,0.5)]',
    ghost: 'bg-white/10 text-white hover:bg-white/20',
  };

  // Size styles
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg',
  };

  // Rounded styles
  const roundedStyles = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  // Width styles
  const widthStyle = fullWidth ? 'w-full' : '';

  // Disabled styles
  const disabledStyle = (disabled || loading) ? 'opacity-50 cursor-not-allowed hover:scale-100' : '';

  // Glow effect (only on hover for primary and success variants)
  const glowStyle = glow && !disabled && !loading && (variant === 'primary' || variant === 'success' || variant === 'secondary')
    ? 'hover:scale-105 transition-all duration-300'
    : '';

  return (
    <button
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${roundedStyles[rounded]}
        ${widthStyle}
        ${disabledStyle}
        ${glowStyle}
        font-medium
        inline-flex
        items-center
        justify-center
        gap-2
        focus:outline-none
        focus:ring-2
        focus:ring-pink-500
        focus:ring-offset-2
        focus:ring-offset-transparent
        transition-all
        duration-300
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {/* Loading Spinner */}
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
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
      )}

      {/* Icon on left */}
      {!loading && icon && iconPosition === 'left' && (
        <span className="flex-shrink-0">{icon}</span>
      )}

      {/* Button text */}
      <span>{children}</span>

      {/* Icon on right */}
      {!loading && icon && iconPosition === 'right' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </button>
  );
}