'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';

interface DropdownItem {
  label: string;
  value: string | number;
  icon?: ReactNode;
  disabled?: boolean;
  divider?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  width?: 'auto' | 'full' | 'sm' | 'md' | 'lg';
  onSelect?: (value: string | number, item: DropdownItem) => void;
  disabled?: boolean;
  className?: string;
}

export default function Dropdown({
  trigger,
  items,
  align = 'left',
  width = 'auto',
  onSelect,
  disabled = false,
  className = '',
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Width classes
  const widthClasses = {
    auto: 'w-auto',
    full: 'w-full',
    sm: 'w-32',
    md: 'w-48',
    lg: 'w-64',
  };

  // Alignment classes
  const alignClasses = {
    left: 'left-0',
    right: 'right-0',
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (item: DropdownItem) => {
    if (item.disabled) return;
    
    if (item.onClick) {
      item.onClick();
    }
    
    if (onSelect) {
      onSelect(item.value, item);
    }
    
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className={`relative inline-block ${className}`}>
      {/* Trigger Button */}
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {trigger}
      </div>

      {/* Dropdown Menu */}
      {isOpen && !disabled && (
        <div
          className={`
            absolute z-50 mt-2
            ${alignClasses[align]}
            ${widthClasses[width]}
            bg-black/90 backdrop-blur-lg
            border border-white/20
            rounded-lg shadow-xl
            overflow-hidden
            animate-fadeIn
          `}
        >
          <div className="py-1">
            {items.map((item, index) => (
              <div key={index}>
                {item.divider ? (
                  <div className="h-px bg-white/10 my-1" />
                ) : (
                  <button
                    onClick={() => handleSelect(item)}
                    disabled={item.disabled}
                    className={`
                      w-full px-4 py-2 text-left text-sm
                      transition-colors duration-150
                      flex items-center gap-2
                      ${item.disabled 
                        ? 'opacity-50 cursor-not-allowed text-white/40' 
                        : item.danger
                          ? 'text-red-400 hover:bg-red-500/10 hover:text-red-300'
                          : 'text-white hover:bg-white/10'
                      }
                    `}
                  >
                    {item.icon && (
                      <span className="flex-shrink-0">{item.icon}</span>
                    )}
                    <span>{item.label}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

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
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}