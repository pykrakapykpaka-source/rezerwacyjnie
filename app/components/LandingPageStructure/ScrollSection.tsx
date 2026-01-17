'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollSectionProps {
  children: React.ReactNode;
  className?: string;
  effect?: 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'scale' | 'parallax';
  delay?: number;
  threshold?: number;
}

const ScrollSection = ({ 
  children, 
  className = '', 
  effect = 'fade', 
  delay = 0, 
  threshold = 0.1 
}: ScrollSectionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, hasAnimated]);

  const getEffectClasses = () => {
    const baseClasses = 'transition-all duration-1000 ease-out';
    
    switch (effect) {
      case 'fade':
        return `${baseClasses} ${isVisible ? 'opacity-100' : 'opacity-0'}`;
      case 'slide-up':
        return `${baseClasses} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`;
      case 'slide-left':
        return `${baseClasses} ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`;
      case 'slide-right':
        return `${baseClasses} ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`;
      case 'scale':
        return `${baseClasses} ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`;
      case 'parallax':
        return `${baseClasses} ${isVisible ? 'opacity-100' : 'opacity-0'}`;
      default:
        return baseClasses;
    }
  };

  return (
    <div 
      ref={ref}
      className={`${getEffectClasses()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollSection; 