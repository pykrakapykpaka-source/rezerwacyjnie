'use client';

import { useEffect, useState } from 'react';

interface ParallaxBackgroundProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

const ParallaxBackground = ({ children, className = '', speed = 0.5 }: ParallaxBackgroundProps) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset * speed);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Animated background elements */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${offset * 0.3}px)` }}
      >
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full opacity-15 blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-16 h-16 bg-gradient-to-br from-green-400 to-teal-400 rounded-full opacity-25 blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-gradient-to-br from-indigo-400 to-blue-400 rounded-full opacity-20 blur-xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Floating geometric shapes */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${offset * 0.2}px)` }}
      >
        <div className="absolute top-32 left-1/3 w-8 h-8 border-2 border-blue-300/30 rotate-45 animate-spin" style={{ animationDuration: '20s' }}></div>
        <div className="absolute bottom-32 right-1/4 w-6 h-6 border-2 border-pink-300/30 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/2 w-4 h-4 bg-green-300/20 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default ParallaxBackground; 