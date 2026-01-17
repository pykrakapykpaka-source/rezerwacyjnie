"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  useScrollProgressAnimation,
  staggerContainer,
  scaleVariants,
  slideUpVariants,
} from "./useScrollAnimation";

const FeaturesSection = () => {
  const {
    ref,
    titleOpacity,
    titleY,
    titleScale,
    subtitleOpacity,
    subtitleY,
    element1Opacity,
    element2Opacity,
    element3Opacity,
    element4Opacity,
    element5Opacity,
    element6Opacity,
    element1Y,
    element2Y,
    element3Y,
    element4Y,
    element5Y,
    element6Y,
    element1Scale,
    element2Scale,
    element3Scale,
    element4Scale,
    element5Scale,
    element6Scale,
  } = useScrollProgressAnimation();

  const features = [
    {
      image: "/LandingImages/1.jpg",
      title: "Szybka Implementacja",
      description: "Gotowy system w 1–3 dni. Integracja bez kodowania.",
    },
    {
      image: "/LandingImages/2.jpg",
      title: "Nowoczesny, responsywny design",
      description: "Działa na każdej przeglądarce i urządzeniu.",
    },
    {
      image: "/LandingImages/3.jpg",
      title: "Bezpieczna architektura danych",
      description: "Zgodność z RODO, szyfrowanie danych klientów.",
    },
    {
      image: "/LandingImages/4.jpg",
      title: "Wbudowana analityka rezerwacji",
      description: "Sprawdź, kto, kiedy i jak często rezerwuje.",
    },
    {
      image: "/LandingImages/5.jpg",
      title: "Wsparcie na każdym etapie",
      description: "Zespół dostępny 7 dni w tygodniu.",
    },
    {
      image: "/LandingImages/6.jpg",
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

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          variants={slideUpVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Dlaczego Rezerwacyjnie.pl?
          </h2>
          <p className="text-xl text-zinc-800 max-w-3xl mx-auto">
            Platforma zaprojektowana z myślą o szybkim uruchomieniu i
            maksymalnej efektywności Twojego biznesu.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={scaleVariants} className="group">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20">
                <div className="relative aspect-video mb-4 rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={400}
                    height={225}
                    className="w-full h-full object-cover"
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
