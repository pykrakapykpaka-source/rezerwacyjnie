"use client";

import ScrollSection from "./ScrollSection";
import image1 from "at/public/counting/1.png";
import image2 from "at/public/counting/2.png";
import image3 from "at/public/counting/3.png";
import image4 from "at/public/counting/4.png";
import image5 from "at/public/counting/5.png";
import image6 from "at/public/counting/6.png";
import Image from "next/image";
const ProcessSection = () => {
  const processSteps = [
    {
      phase: image1,
      title: "Konsultacja",
      description: "Poznajemy Twój biznes i potrzeby - 1 dzień.",
      duration: "1 dzień",
      icon: "🔍",
    },
    {
      phase: image2,
      title: "Konfiguracja",
      description: "Przygotowujemy system pod Twoje wymagania - 1-2 dni.",
      duration: "1-2 dni",
      icon: "⚙️",
    },
    {
      phase: image3,
      title: "Integracja",
      description:
        "Podpinamy istniejący system lub kalendarz Google - 1 dzień.",
      duration: "1 dzień",
      icon: "🔗",
    },
    {
      phase: image4,
      title: "Testy",
      description: "Sprawdzamy działanie systemu - 1 dzień.",
      duration: "1 dzień",
      icon: "✅",
    },
    {
      phase: image5,
      title: "Start!",
      description: "Możesz zacząć zbierać rezerwacje online.",
      duration: "1 dzień",
      icon: "🚀",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-wave"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-500 bg-clip-text text-transparent">
            Jak to działa?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Proces wdrożenia systemu rezerwacji online w 5 prostych kroków. Od
            konsultacji do uruchomienia w maksymalnie 5 dni.
          </p>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {processSteps.map((step, index) => (
            <ScrollSection key={index} effect="slide-up" delay={index * 200}>
              <div className="relative">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="text-4xl mb-4 -ml-4">
                    <Image
                      src={step.phase}
                      alt="Phase"
                      width={100}
                      height={100}
                    />
                  </div>

                  <h3 className="text-lg font-semibold mb-3 text-gray-800">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <div className="text-xs text-blue-500 font-semibold">
                    {step.duration}
                  </div>
                </div>

                {/* Connection line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
                  </div>
                )}
              </div>
            </ScrollSection>
          ))}
        </div>

        <ScrollSection effect="fade" delay={1000} className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
            <h3 className="!text-white text-2xl md:text-3xl font-bold mb-4">
              🚀 Rozpocznij już dziś
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Nie czekaj - pierwsza konsultacja jest darmowa i trwa tylko 30
              minut!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                📅 Umów konsultację
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
                🎥 Zobacz demo
              </button>
            </div>
          </div>
        </ScrollSection>
      </div>
    </section>
  );
};

export default ProcessSection;
