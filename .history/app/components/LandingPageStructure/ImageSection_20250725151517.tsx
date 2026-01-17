"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  useScrollAnimation,
  slideUpVariants,
  scaleVariants,
  fadeInVariants,
} from "./useScrollAnimation";

const ImageSection = () => {
  const [activeImage, setActiveImage] = useState(0);
  const { ref, isInView } = useScrollAnimation(0.1);

  const images = [
    { src: "/LandingImages/1.jpg", alt: "Salon beauty z systemem rezerwacji" },
    { src: "/LandingImages/2.jpg", alt: "Panel administracyjny rezerwacji" },
    { src: "/LandingImages/3.jpg", alt: "Aplikacja mobilna dla klientów" },
    { src: "/LandingImages/4.jpg", alt: "Integracja z systemami" },
    { src: "/LandingImages/5.jpg", alt: "Analytics i raporty" },
    { src: "/LandingImages/6.jpg", alt: "Wsparcie i onboarding" },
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
          variants={slideUpVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Zobacz jak to działa
          </h2>
          <p className="text-xl text-zinc-800 max-w-3xl mx-auto">
            Platforma rezerwacji online, która łączy Twoją stronę z istniejącymi
            systemami
          </p>
        </motion.div>

        {/* Main Image Display */}
        <motion.div
          className="mb-8"
          variants={fadeInVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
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
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto"
          variants={scaleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {images.map((image, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                activeImage === index
                  ? "ring-4 ring-blue-500 scale-105"
                  : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
              }`}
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
        </motion.div>

        {/* Image Descriptions */}
        <motion.div
          className="mt-8 text-center"
          variants={slideUpVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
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
