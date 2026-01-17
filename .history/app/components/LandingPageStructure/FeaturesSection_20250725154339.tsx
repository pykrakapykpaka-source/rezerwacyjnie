"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const FeaturesSection = () => {
  const mainWrapper = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mainWrapper,
    offset: ["start end", "end start"],
  });

  // 3D Transform values for overall section
  const sectionScale = useTransform(
    scrollYProgress,
    [0.2, 0.6, 1],
    [0.8, 1, 1.2]
  );
  const sectionRotateX = useTransform(
    scrollYProgress,
    [0.1, 0.7, 1],
    [0, 2, 0]
  );
  const sectionRotateY = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

  // Element positions - properly spaced
  const element1PosX = useTransform(scrollYProgress, [0.1, 0.3], [-200, 0]);
  const element1PosY = useTransform(
    scrollYProgress,
    [0.1, 0.7, 1],
    [100, 0, -50]
  );
  const element1PosZ = useTransform(scrollYProgress, [0.1, 0.5], [0, 100]);

  const element2PosX = useTransform(scrollYProgress, [0.2, 0.4], [200, 0]);
  const element2PosY = useTransform(
    scrollYProgress,
    [0.2, 0.8, 1],
    [100, 0, -50]
  );
  const element2PosZ = useTransform(scrollYProgress, [0.2, 0.6], [0, 100]);
  const element2RotationX = useTransform(scrollYProgress, [0.2, 0.4], [0, 5]);
  const element2Scale = useTransform(scrollYProgress, [0.2, 0.6], [0.8, 1]);

  const element3PosX = useTransform(scrollYProgress, [0.3, 0.5], [-200, 0]);
  const element3PosY = useTransform(
    scrollYProgress,
    [0.3, 0.9, 1],
    [100, 0, -50]
  );
  const element3PosZ = useTransform(scrollYProgress, [0.3, 0.7], [0, 100]);

  const element4PosX = useTransform(scrollYProgress, [0.4, 0.6], [200, 0]);
  const element4PosY = useTransform(
    scrollYProgress,
    [0.4, 1, 1],
    [100, 0, -50]
  );
  const element4PosZ = useTransform(scrollYProgress, [0.4, 0.8], [0, 100]);
  const element4RotationX = useTransform(scrollYProgress, [0.4, 0.6], [0, -5]);
  const element4Scale = useTransform(scrollYProgress, [0.4, 0.8], [0.8, 1]);

  const element5PosX = useTransform(scrollYProgress, [0.5, 0.7], [-200, 0]);
  const element5PosY = useTransform(
    scrollYProgress,
    [0.5, 1, 1],
    [100, 0, -50]
  );
  const element5PosZ = useTransform(scrollYProgress, [0.5, 0.9], [0, 100]);

  const element6PosX = useTransform(scrollYProgress, [0.6, 0.8], [200, 0]);
  const element6PosY = useTransform(
    scrollYProgress,
    [0.6, 1, 1],
    [100, 0, -50]
  );
  const element6PosZ = useTransform(scrollYProgress, [0.6, 1], [0, 100]);
  const element6RotationX = useTransform(scrollYProgress, [0.6, 0.8], [0, 3]);
  const element6Scale = useTransform(scrollYProgress, [0.6, 1], [0.8, 1]);

  // Text animations
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );
  const titleY = useTransform(scrollYProgress, [0, 0.2], [100, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

  const subtitleOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.3, 0.7, 0.9],
    [0, 1, 1, 0]
  );
  const subtitleY = useTransform(scrollYProgress, [0.1, 0.3], [50, 0]);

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
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-pink-50 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0">
        <div className="shape-grid"></div>
        <div className="shape-wave"></div>
        <div className="shape-wave"></div>
        <div className="shape-circle"></div>
        <div className="shape-dots"></div>
        <div className="shape-dots"></div>
      </div>

      {/* Main content wrapper */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center">
        <div className="container mx-auto px-4 py-20">
          {/* Section Title */}
          <motion.div
            className="text-center mb-16"
            style={{
              opacity: titleOpacity,
              y: titleY,
              scale: titleScale,
            }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Dlaczego Rezerwacyjnie.pl?
            </h2>
            <motion.p
              className="text-xl text-zinc-800 max-w-3xl mx-auto"
              style={{
                opacity: subtitleOpacity,
                y: subtitleY,
              }}
            >
              Platforma zaprojektowana z myślą o szybkim uruchomieniu i
              maksymalnej efektywności Twojego biznesu.
            </motion.p>
          </motion.div>

          {/* 3D Elements Container */}
          <motion.div
            className="relative"
            style={{
              scale: sectionScale,
              rotateX: sectionRotateX,
              rotateY: sectionRotateY,
            }}
            ref={mainWrapper}
          >
            {/* Column layout for features */}
            <div className="flex flex-col gap-8 max-w-4xl mx-auto">
              {features.map((feature, index) => {
                const elementPosX = [
                  element1PosX,
                  element2PosX,
                  element3PosX,
                  element4PosX,
                  element5PosX,
                  element6PosX,
                ][index];
                const elementPosY = [
                  element1PosY,
                  element2PosY,
                  element3PosY,
                  element4PosY,
                  element5PosY,
                  element6PosY,
                ][index];
                const elementPosZ = [
                  element1PosZ,
                  element2PosZ,
                  element3PosZ,
                  element4PosZ,
                  element5PosZ,
                  element6PosZ,
                ][index];
                const elementRotationX = [
                  null,
                  element2RotationX,
                  null,
                  element4RotationX,
                  null,
                  element6RotationX,
                ][index];
                const elementScale = [
                  null,
                  element2Scale,
                  null,
                  element4Scale,
                  null,
                  element6Scale,
                ][index];

                return (
                  <motion.div
                    key={index}
                    style={{
                      translateX: elementPosX,
                      translateY: elementPosY,
                      translateZ: elementPosZ,
                      rotateX: elementRotationX || 0,
                      scale: elementScale || 1,
                    }}
                    className="group"
                  >
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                      <div className="flex flex-col md:flex-row gap-8">
                        <div className="relative aspect-video w-full md:w-1/2 rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
                          <Image
                            src={feature.image}
                            alt={feature.title}
                            width={400}
                            height={225}
                            className="w-full h-full object-cover"
                            priority={index < 2}
                          />
                        </div>
                        <div className="flex flex-col justify-center md:w-1/2">
                          <h3 className="text-xl font-semibold mb-4 text-gray-800">
                            {feature.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
