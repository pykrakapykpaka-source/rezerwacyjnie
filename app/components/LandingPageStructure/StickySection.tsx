'use client';

import { useEffect, useRef, useState } from 'react';

interface StickySectionProps {
  children: React.ReactNode;
  className?: string;
  stickyClass?: string;
  offset?: number;
}

const StickySection = ({ 
  children, 
  className = '', 
  stickyClass = 'sticky top-0', 
  offset = 0 
}: StickySectionProps) => {
  const [isSticky, setIsSticky] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setIsSticky(rect.top <= offset);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [offset]);

  return (
    <div 
      ref={ref}
      className={`${isSticky ? stickyClass : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default StickySection; 