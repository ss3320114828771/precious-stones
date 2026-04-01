'use client';

import { useEffect, useRef } from 'react';

interface StarsProps {
  count?: number;
  className?: string;
}

export default function StarsBackground({ 
  count = 80, 
  className = '' 
}: StarsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear existing stars
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    // Create stars
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      const size = Math.random() * 3 + 1;
      
      star.style.position = 'absolute';
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.backgroundColor = `hsl(${Math.random() * 60 + 300}, 100%, 70%)`;
      star.style.borderRadius = '50%';
      star.style.opacity = `${Math.random() * 0.6 + 0.3}`;
      star.style.animation = `floatStar ${Math.random() * 4 + 3}s ease-in-out infinite`;
      star.style.animationDelay = `${Math.random() * 5}s`;
      star.style.boxShadow = `0 0 ${size * 2}px rgba(255,255,255,0.8)`;
      
      container.appendChild(star);
    }

    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [count]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{ zIndex: 0 }}
    >
      <style>{`
        @keyframes floatStar {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}