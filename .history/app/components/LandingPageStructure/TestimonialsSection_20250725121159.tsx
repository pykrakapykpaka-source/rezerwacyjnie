'use client';

import ScrollSection from './ScrollSection';
import { useState, useEffect } from 'react';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Anna Kowalska',
      role: 'Właścicielka salonu fryzjerskiego',
      content: 'Nie musimy już ręcznie wpisywać rezerwacji. Klienci mogą rezerwować przez naszą stronę lub istniejący system – a wszystko się synchronizuje.',
      rating: 5
    },
    {
      name: 'Marek Nowak',
      role: 'Manager restauracji',
      content: 'W ciągu miesiąca nasze rezerwacje wzrosły o 300%. System działa bez zarzutu, a klienci są zadowoleni z łatwości rezerwacji.',
      rating: 5
    },
    {
      name: 'Karolina Wiśniewska',
      role: 'Lekarz dentysta',
      content: 'Oszczędzamy 3 godziny dziennie na ręcznym wprowadzaniu rezerwacji. Integracja z istniejącym systemem działa perfekcyjnie.',
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-wave"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            💬 Co mówią nasi klienci
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Poznaj historie naszych klientów, którzy dzięki integracji z istniejącymi systemami zwiększyli swoje rezerwacje i usprawnili codzienną pracę.
          </p>
        </ScrollSection>

        <ScrollSection effect="fade" className="relative">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/30">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-2xl text-yellow-400">⭐</span>
                  ))}
                </div>
                
                <blockquote className="text-xl md:text-2xl text-gray-700 mb-8 italic leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>
                
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[currentTestimonial].name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-lg">
                      {testimonials[currentTestimonial].name}
                    </div>
                    <div className="text-gray-600">
                      {testimonials[currentTestimonial].role}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </ScrollSection>
      </div>
    </section>
  );
};

export default TestimonialsSection; 