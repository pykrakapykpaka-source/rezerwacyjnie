'use client';

import ScrollSection from './ScrollSection';
import ParallaxBackground from './ParallaxBackground';

const CTASection = () => {
  return (
    <ParallaxBackground className="bg-white py-20 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-wave"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
              Co dostajesz po dokonaniu zakupu?
            </h2>
            <p className="text-xl md:text-2xl text-zinc-800 mb-12 max-w-3xl mx-auto">
              Kompletny pakiet do uruchomienia systemu rezerwacji online.
            </p>
            
            <ScrollSection effect="scale" delay={300}>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <button className="px-12 py-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                  🚀 Wypróbuj darmowe demo
                </button>
                <button className="px-12 py-6 border-3 border-blue-500 text-blue-500 font-bold text-lg rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300 transform hover:scale-105">
                  📞 Umów się z ekspertem
                </button>
              </div>
            </ScrollSection>

            <ScrollSection effect="fade" delay={600}>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-6 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
                  <div className="text-3xl mb-4">🌐</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">Strona rezerwacji</h3>
                  <p className="text-gray-600">Z Twoim brandingiem</p>
                </div>
                <div className="text-center p-6 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
                  <div className="text-3xl mb-4">🔗</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">Integracja</h3>
                  <p className="text-gray-600">Z istniejącymi systemami lub Google Calendar</p>
                </div>
                <div className="text-center p-6 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
                  <div className="text-3xl mb-4">📊</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">Panel analityczny</h3>
                  <p className="text-gray-600">Statystyki i raporty</p>
                </div>
              </div>
            </ScrollSection>

            <ScrollSection effect="fade" delay={900}>
              <div className="mt-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white">
                <h3 className="!text-white text-2xl md:text-3xl font-bold mb-4">
                  🎯 Gwarancja satysfakcji
                </h3>
                <p className="text-lg mb-6 opacity-90">
                  Jeśli w ciągu 30 dni nie zobaczysz wzrostu rezerwacji o minimum 50%, zwrócimy Ci pełną kwotę.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    🚀 Rozpocznij teraz
                  </button>
                  <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-all duration-300">
                    📖 Zobacz więcej
                  </button>
                </div>
              </div>
            </ScrollSection>
          </div>
        </ScrollSection>
      </div>
    </ParallaxBackground>
  );
};

export default CTASection; 