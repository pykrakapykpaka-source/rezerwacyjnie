"use client";

import ScrollSection from "./ScrollSection";
import ParallaxBackground from "./ParallaxBackground";

const SystemIntegrationSection = () => {
  const steps = [
    {
      number: "01",
      title: "Połącz swoje konto",
      description:
        "Bezpieczne połączenie z Twoim systemem rezerwacji w kilka kliknięć.",
      icon: "🔗",
    },
    {
      number: "02",
      title: "Skonfiguruj integrację",
      description:
        "Automatyczna synchronizacja kalendarza i usług - zero ręcznej pracy.",
      icon: "⚙️",
    },
    {
      number: "03",
      title: "Zacznij otrzymywać rezerwacje",
      description:
        "Klienci rezerwują przez oba systemy - wszystko się synchronizuje automatycznie.",
      icon: "📅",
    },
  ];

  const benefits = [
    {
      icon: "🚀",
      title: "Dwukrotnie więcej rezerwacji",
      description:
        "Bez zmiany procesu pracy - klienci mogą rezerwować przez oba systemy.",
    },
    {
      icon: "📊",
      title: "Pełna automatyzacja",
      description:
        "Żadnego kopiowania danych ręcznie - wszystko synchronizuje się automatycznie.",
    },
    {
      icon: "💰",
      title: "Więcej kanałów sprzedaży",
      description: "Ten sam kalendarz, więcej możliwości dotarcia do klientów.",
    },
    {
      icon: "⏰",
      title: "Zwiększenie przychodów",
      description: "Nawet o 50% w 30 dni dzięki podwójnym kanałom rezerwacji.",
    },
  ];

  return (
    <ParallaxBackground className="py-20 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-grid"></div>
      <div className="shape-wave"></div>
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
            📈 Korzyści z integracji systemów
          </h2>
          <p className="text-xl md:text-2xl text-zinc-800 max-w-4xl mx-auto mb-8">
            Posiadamy system z wbudowanym poradnikiem jak połączyć naszą
            platformę rezerwacyjną z istniejącymi systemami by zdobywać więcej
            rezerwacji online.
          </p>
          <button
            onClick={() => console.log("implement form logic")}
            className="inline-block px-6 py-3 bg-blue-700 text-white font-semibold rounded-full"
          >
            Zamów wycenę
          </button>
        </ScrollSection>

        {/* Steps */}
        <ScrollSection effect="slide-up" delay={300} className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <div className="text-3xl font-bold text-blue-500 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollSection>

        {/* Benefits */}
        <ScrollSection effect="slide-up" delay={600}>
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-600 to-blue-500 bg-clip-text text-transparent">
              Korzyści integracji
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Integracja z istniejącymi systemami to klucz do podwojenia
              rezerwacji bez dodatkowej pracy. Automatyczna synchronizacja,
              więcej kanałów sprzedaży.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollSection key={index} effect="scale" delay={index * 150}>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20">
                  <div className="text-3xl mb-4">{benefit.icon}</div>
                  <h4 className="text-lg font-semibold mb-3 text-gray-800">
                    {benefit.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </ScrollSection>
            ))}
          </div>
        </ScrollSection>

        {/* CTA */}
        <ScrollSection effect="fade" delay={900} className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
            <h3 className="!text-white text-2xl md:text-3xl font-bold mb-4">
              🚀 Rozpocznij integrację już dziś
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Połącz swój system z naszą platformą i zwiększ swoje rezerwacje o
              50% w pierwszym miesiącu!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                📖 Zobacz poradnik
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
                🎥 Zobacz demo
              </button>
            </div>
          </div>
        </ScrollSection>
      </div>
    </ParallaxBackground>
  );
};

export default SystemIntegrationSection;
