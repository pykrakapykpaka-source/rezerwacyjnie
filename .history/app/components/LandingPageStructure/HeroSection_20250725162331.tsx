"use client";

import ScrollSection from "./ScrollSection";
import ParallaxBackground from "./ParallaxBackground";

const HeroSection = () => {
  return (
    <ParallaxBackground className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-circle"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>

      <div className="container mx-auto px-4 text-center relative z-10 py-24 lg:py-0">
        <ScrollSection effect="slide-up" delay={200}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
            System rezerwacji online
          </h1>
        </ScrollSection>

        <ScrollSection effect="slide-up" delay={400}>
          <p className="text-xl md:text-2xl text-zinc-800 mb-8 max-w-4xl mx-auto">
            Szybkie uruchomienie systemu rezerwacji online zintegrowanego z
            istniejącymi systemami i narzędziami.
          </p>
          <p className="text-lg text-gray-600 mb-8">
            Dla salonów, usługodawców, konsultantów i branży beauty.
          </p>
        </ScrollSection>

        <ScrollSection effect="slide-up" delay={600}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              Wypróbuj DEMO
            </button>
            <button className="px-8 py-4 border-2 border-blue-500 text-blue-500 font-bold text-lg rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300">
              Darmowa wycena
            </button>
          </div>
        </ScrollSection>
        <ScrollSection effect="slide-up" delay={700}>
          <div className="w-max max-w-full mx-auto bg-white/80 backdrop-blur-sm rounded-lg mb-12">
            <div className="relative h-12 overflow-hidden">
              <div
                className="transition-all duration-500 ease-in-out"
                style={{
                  transform: `translateY(-${currentIndex * 48}px)`,
                }}
              >
                {[
                  {
                    text: "Anna K. zarobiła <span class='text-blue-500 font-bold'>2175 zł</span> w tym miesiącu",
                    icon: "💰",
                  },
                  {
                    text: "Salon Beauty Plus: <span class='text-blue-500 font-bold'>+210</span> nowych klientów",
                    icon: "👥",
                  },
                  {
                    text: "Gabinet Med-Spa: <span class='text-blue-500 font-bold'>98%</span> pozytywnych opinii",
                    icon: "⭐",
                  },
                  {
                    text: "Studio Fryzur Deluxe: <span class='text-blue-500 font-bold'>+45%</span> więcej rezerwacji",
                    icon: "📈",
                  },
                  {
                    text: "Marek S. oszczędził <span class='text-blue-500 font-bold'>12h</span> tygodniowo",
                    icon: "⏰",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/80 border border-white/20 h-12"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100">
                        <span className="text-xl">{item.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p
                          className="text-sm text-gray-800 font-medium"
                          dangerouslySetInnerHTML={{ __html: item.text }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollSection>
        <ScrollSection effect="fade" delay={800}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <div className="w-5 h-5 bg-blue-500 rounded-full"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                Szybka implementacja
              </h3>
              <p className="text-gray-600 text-sm">Gotowy w 1-3 dni</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <div className="w-5 h-5 bg-green-500 rounded-full"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                Łatwa integracja
              </h3>
              <p className="text-gray-600 text-sm">Z istniejącymi systemami</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <div className="w-5 h-5 bg-purple-500 rounded-full"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                Więcej rezerwacji
              </h3>
              <p className="text-gray-600 text-sm">Nawet o 300% wzrost</p>
            </div>
          </div>
        </ScrollSection>
      </div>
    </ParallaxBackground>
  );
};

export default HeroSection;
