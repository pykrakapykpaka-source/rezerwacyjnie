"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  useScrollAnimation,
  staggerContainer,
  scaleVariants,
  slideUpVariants,
} from "./useScrollAnimation";

const FeaturesSection = () => {
  const features = [
    {
      image: "/DemoImages/1.png",
      title: "Szybka Implementacja",
      description: "Gotowy system w 1–3 dni. Integracja bez kodowania.",
    },
    {
      image: "/DemoImages/2.png",
      title: "Nowoczesny, responsywny design",
      description: "Działa na każdej przeglądarce i urządzeniu.",
    },
    {
      image: "/DemoImages/3.png",
      title: "Bezpieczna architektura danych",
      description: "Zgodność z RODO, szyfrowanie danych klientów.",
    },
    {
      image: "/DemoImages/4.png",
      title: "Wbudowana analityka rezerwacji",
      description: "Sprawdź, kto, kiedy i jak często rezerwuje.",
    },
    {
      image: "/DemoImages/5.png",
      title: "Wsparcie na każdym etapie",
      description: "Zespół dostępny 7 dni w tygodniu.",
    },
    {
      image: "/DemoImages/6.png",
      title: "Gotowość na ruch",
      description:
        "Utrzymanie 99.9% uptime nawet przy dużej liczbie rezerwacji.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-pink-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-grid"></div>
      <div className="shape-wave"></div>
      <div className="shape-wave"></div>
      <div className="shape-circle"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Dlaczego Rezerwacyjnie.pl?
          </h2>
          <p className="text-xl text-zinc-800 max-w-3xl mx-auto">
            Platforma zaprojektowana z myślą o szybkim uruchomieniu i
            maksymalnej efektywności Twojego biznesu.
          </p>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {features.map((feature, index) => (
            <ScrollSection
              key={index}
              effect="slide-up"
              delay={index * 200}
              className="group min-w-full"
            >
              <div className="bg-white/80 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 w-full">
                <div className="relative w-full mb-4 rounded-lg group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover rounded-lg"
                    priority={index < 3}
                  />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
