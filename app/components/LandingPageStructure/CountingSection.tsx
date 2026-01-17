'use client';

import { useEffect, useState, useRef } from 'react';
import ScrollSection from './ScrollSection';

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

const Counter = ({ end, duration = 2000, suffix = '', prefix = '' }: CounterProps) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounter();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounter = () => {
    const startTime = Date.now();
    const startValue = 0;

    const updateCounter = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (end - startValue) * easeOutQuart);
      
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  return (
    <div ref={ref} className="text-center">
      <span className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
        {prefix}{count}{suffix}
      </span>
    </div>
  );
};

const CountingSection = () => {
  const stats = [
    { number: 15000, suffix: '+', label: 'Rezerwacji miesięcznie' },
    { number: 500, suffix: '+', label: 'Zadowolonych klientów' },
    { number: 300, suffix: '%', label: 'Wzrost rezerwacji' },
    { number: 48, suffix: 'h', label: 'Czas implementacji' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-circle"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            📈 Nasze osiągnięcia w liczbach
          </h2>
          <p className="text-xl text-zinc-800 max-w-3xl mx-auto">
            Rezultaty, które mówią same za siebie - sprawdź, jak nasi klienci zwiększają swoje przychody.
          </p>
        </ScrollSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <ScrollSection key={index} effect="scale" delay={index * 200}>
              <div className="text-center">
                <Counter 
                  end={stat.number} 
                  suffix={stat.suffix}
                  duration={2500}
                />
                <p className="text-gray-600 mt-4 font-medium">{stat.label}</p>
              </div>
            </ScrollSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountingSection; 