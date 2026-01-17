"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useScrollProgressAnimation } from "./useScrollAnimation";

const ImageSection = () => {
  const [activeImage, setActiveImage] = useState(0);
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
    scale,
    opacity,
    y,
    rotateX,
    rotateY,
    blur,
  } = useScrollProgressAnimation();

  const images = [
    { src: "/LandingImages/1.jpg", alt: "Salon beauty z systemem rezerwacji" },
    { src: "/LandingImages/2.jpg", alt: "Panel administracyjny rezerwacji" },
    { src: "/LandingImages/3.jpg", alt: "Aplikacja mobilna dla klientów" },
    { src: "/LandingImages/4.jpg", alt: "Integracja z systemami" },
    { src: "/LandingImages/5.jpg", alt: "Analytics i raporty" },
    { src: "/LandingImages/6.jpg", alt: "Wsparcie i onboarding" },
  ];

  const thumbnailAnimations = [
    { opacity: element1Opacity, y: element1Y, scale: element1Scale },
    { opacity: element2Opacity, y: element2Y, scale: element2Scale },
    { opacity: element3Opacity, y: element3Y, scale: element3Scale },
    { opacity: element4Opacity, y: element4Y, scale: element4Scale },
    { opacity: element5Opacity, y: element5Y, scale: element5Scale },
    { opacity: element6Opacity, y: element6Y, scale: element6Scale },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-dots"></div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          style={{
            opacity: titleOpacity,
            y: titleY,
            scale: titleScale,
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Zobacz jak to działa
          </h2>
          <motion.p
            className="text-xl text-zinc-800 max-w-3xl mx-auto"
            style={{
              opacity: subtitleOpacity,
              y: subtitleY,
            }}
          >
            Platforma rezerwacji online, która łączy Twoją stronę z istniejącymi
            systemami
          </motion.p>
        </motion.div>

        {/* Main Image Display */}
        <motion.div
          className="mb-8"
          style={{
            opacity,
            y,
            scale,
            rotateX,
            rotateY,
            filter: `blur(${blur}px)`,
          }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={images[activeImage].src}
                alt={images[activeImage].alt}
                width={1200}
                height={675}
                className="w-full h-full object-cover transition-all duration-500"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </motion.div>

        {/* Image Thumbnails */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {images.map((image, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                activeImage === index
                  ? "ring-4 ring-blue-500 scale-105"
                  : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
              }`}
              style={thumbnailAnimations[index]}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={200}
                height={112}
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute inset-0 transition-all duration-300 ${
                  activeImage === index
                    ? "bg-blue-500/20"
                    : "bg-black/0 hover:bg-black/10"
                }`}
              ></div>
            </motion.button>
          ))}
        </div>

        {/* Image Descriptions */}
        <motion.div
          className="mt-8 text-center"
          style={{
            opacity: titleOpacity,
            y: titleY,
            scale: titleScale,
          }}
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {images[activeImage].alt}
          </h3>
          <p className="text-gray-600">
            Kliknij na miniaturę, aby zobaczyć więcej szczegółów
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageSection;
