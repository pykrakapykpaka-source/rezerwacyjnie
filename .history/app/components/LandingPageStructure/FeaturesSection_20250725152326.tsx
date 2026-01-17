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

  // 3D Transform values
  const scale = useTransform(scrollYProgress, [0.2, 0.6, 1], [0, 1.5, 25]);
  const rotateX = useTransform(scrollYProgress, [0.1, 0.7, 1], [0, 8, 9.3]);
  const rotateY = useTransform(scrollYProgress, [0.4, 0.6], [0, 3]);
  const rotateZ = useTransform(scrollYProgress, [0.4, 0.6, 1], [0, 3, 6]);

  // Element positions
  const element1PosX = useTransform(scrollYProgress, [0.1, 0.3], [0, 0]);
  const element1PosY = useTransform(scrollYProgress, [0.1, 0.7, 1], [1, 0, -8]);
  const element1PosZ = useTransform(scrollYProgress, [0.1, 0.5], [1, 2.8]);

  const element2PosX = useTransform(scrollYProgress, [0.1, 0.3], [0, 0]);
  const element2PosY = useTransform(scrollYProgress, [0.1, 0.6], [0, -7]);
  const element2PosZ = useTransform(scrollYProgress, [0.1, 0.6], [0, 2]);
  const element2RotationX = useTransform(scrollYProgress, [0.1, 0.3], [0, 2]);
  const element2Scale = useTransform(scrollYProgress, [0.1, 0.6], [1, 2]);

  const element3PosX = useTransform(scrollYProgress, [0.2, 0.4], [0, 0]);
  const element3PosY = useTransform(scrollYProgress, [0.2, 0.8, 1], [1, 0, -6]);
  const element3PosZ = useTransform(scrollYProgress, [0.2, 0.6], [1, 2.5]);

  const element4PosX = useTransform(scrollYProgress, [0.2, 0.4], [0, 0]);
  const element4PosY = useTransform(scrollYProgress, [0.2, 0.7], [0, -5]);
  const element4PosZ = useTransform(scrollYProgress, [0.2, 0.7], [0, 1.8]);
  const element4RotationX = useTransform(scrollYProgress, [0.2, 0.4], [0, 1.5]);
  const element4Scale = useTransform(scrollYProgress, [0.2, 0.7], [1, 1.8]);

  const element5PosX = useTransform(scrollYProgress, [0.3, 0.5], [0, 0]);
  const element5PosY = useTransform(scrollYProgress, [0.3, 0.9, 1], [1, 0, -4]);
  const element5PosZ = useTransform(scrollYProgress, [0.3, 0.7], [1, 2.2]);

  const element6PosX = useTransform(scrollYProgress, [0.3, 0.5], [0, 0]);
  const element6PosY = useTransform(scrollYProgress, [0.3, 0.8], [0, -3]);
  const element6PosZ = useTransform(scrollYProgress, [0.3, 0.8], [0, 1.5]);
  const element6RotationX = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const element6Scale = useTransform(scrollYProgress, [0.3, 0.8], [1, 1.6]);

  // Text animations
  const h1TextOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.3, 0.4],
    [0, 1, 0]
  );
  const h2TextOpacity = useTransform(
    scrollYProgress,
    [0.4, 0.5, 0.6],
    [0, 1, 0]
  );
  const h4TextOpacity = useTransform(
    scrollYProgress,
    [0.6, 0.7, 0.9],
    [0, 1, 0]
  );
  const h1TextTranslateX = useTransform(
    scrollYProgress,
    [0.1, 0.2, 0.4],
    ["5vw", "10vw", "15vw"]
  );
  const h2TextTranslateX = useTransform(
    scrollYProgress,
    [0.4, 0.5, 0.6],
    ["5vw", "10vw", "15vw"]
  );
  const h1TextTranslateY = useTransform(
    scrollYProgress,
    [0.1, 0.2, 0.4],
    ["-4vw", "0vw", "4vw"]
  );
  const h2TextTranslateY = useTransform(
    scrollYProgress,
    [0.4, 0.5, 0.6],
    ["4vw", "0vw", "-4vw"]
  );
  const h4TextTranslateY = useTransform(
    scrollYProgress,
    [0.6, 0.7, 0.9],
    ["4vw", "0vw", "-4vw"]
  );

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
    <>
      <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-pink-50 relative overflow-hidden">
        {/* Shape designs */}
        <div className="shape-grid"></div>
        <div className="shape-wave"></div>
        <div className="shape-wave"></div>
        <div className="shape-circle"></div>
        <div className="shape-dots"></div>
        <div className="shape-dots"></div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            style={{
              opacity: h1TextOpacity,
              translateX: h1TextTranslateX,
              translateY: h1TextTranslateY,
            }}
            className="font-bold text-[22px] sm:text-5xl lg:text-7xl xl:text-8xl fixed top-1/4 left-0 z-[500] font-sans"
          >
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent px-6 box-decoration-clone shadow-lg shadow-black select-none w-max">
              Dlaczego Rezerwacyjnie.pl?
            </div>
          </motion.h2>
          <motion.h2
            style={{
              opacity: h2TextOpacity,
              translateX: h2TextTranslateX,
              translateY: h2TextTranslateY,
            }}
            className="font-bold text-[18px] sm:text-3xl lg:text-5xl xl:text-6xl fixed top-1/3 left-0 z-[500] font-sans"
          >
            <div className="text-zinc-800 px-6 box-decoration-clone shadow-lg shadow-black select-none w-max">
              Platforma zaprojektowana z myślą o szybkim uruchomieniu
            </div>
          </motion.h2>
          <motion.h4
            style={{
              opacity: h4TextOpacity,
              translateY: h4TextTranslateY,
            }}
            className="font-semibold text-[16px] sm:text-2xl lg:text-4xl xl:text-5xl fixed top-1/2 left-0 z-[500] font-sans"
          >
            <div className="text-zinc-600 px-6 box-decoration-clone shadow-lg shadow-black select-none w-max">
              i maksymalnej efektywności Twojego biznesu
            </div>
          </motion.h4>
        </div>
      </section>

      <motion.div
        className="absolute left-0 top-0 h-[700vh] w-screen"
        ref={mainWrapper}
      >
        {/* 3D Elements */}
        <motion.div
          style={{
            translateX: element1PosX,
            translateY: element1PosY,
            translateZ: element1PosZ,
            scale,
            rotateX,
            rotateY,
            rotateZ,
          }}
          className="fixed top-1/4 left-1/4 z-[400]"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 w-80">
            <div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
              <Image
                src={features[0].image}
                alt={features[0].title}
                width={320}
                height={180}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {features[0].title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {features[0].description}
            </p>
          </div>
        </motion.div>

        <motion.div
          style={{
            translateX: element2PosX,
            translateY: element2PosY,
            translateZ: element2PosZ,
            rotateX: element2RotationX,
            scale: element2Scale,
          }}
          className="fixed top-1/3 right-1/4 z-[400]"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 w-80">
            <div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
              <Image
                src={features[1].image}
                alt={features[1].title}
                width={320}
                height={180}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {features[1].title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {features[1].description}
            </p>
          </div>
        </motion.div>

        <motion.div
          style={{
            translateX: element3PosX,
            translateY: element3PosY,
            translateZ: element3PosZ,
          }}
          className="fixed top-1/2 left-1/6 z-[400]"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 w-80">
            <div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
              <Image
                src={features[2].image}
                alt={features[2].title}
                width={320}
                height={180}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {features[2].title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {features[2].description}
            </p>
          </div>
        </motion.div>

        <motion.div
          style={{
            translateX: element4PosX,
            translateY: element4PosY,
            translateZ: element4PosZ,
            rotateX: element4RotationX,
            scale: element4Scale,
          }}
          className="fixed top-1/2 right-1/6 z-[400]"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 w-80">
            <div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
              <Image
                src={features[3].image}
                alt={features[3].title}
                width={320}
                height={180}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {features[3].title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {features[3].description}
            </p>
          </div>
        </motion.div>

        <motion.div
          style={{
            translateX: element5PosX,
            translateY: element5PosY,
            translateZ: element5PosZ,
          }}
          className="fixed top-2/3 left-1/4 z-[400]"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 w-80">
            <div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
              <Image
                src={features[4].image}
                alt={features[4].title}
                width={320}
                height={180}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {features[4].title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {features[4].description}
            </p>
          </div>
        </motion.div>

        <motion.div
          style={{
            translateX: element6PosX,
            translateY: element6PosY,
            translateZ: element6PosZ,
            rotateX: element6RotationX,
            scale: element6Scale,
          }}
          className="fixed top-2/3 right-1/4 z-[400]"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 w-80">
            <div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
              <Image
                src={features[5].image}
                alt={features[5].title}
                width={320}
                height={180}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {features[5].title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {features[5].description}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default FeaturesSection;
