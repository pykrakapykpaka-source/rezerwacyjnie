"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const ImageSection = () => {
  const [activeImage, setActiveImage] = useState(0);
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

  // Main image transforms
  const mainImagePosX = useTransform(scrollYProgress, [0.1, 0.3], [-100, 0]);
  const mainImagePosY = useTransform(
    scrollYProgress,
    [0.1, 0.7, 1],
    [50, 0, -30]
  );
  const mainImagePosZ = useTransform(scrollYProgress, [0.1, 0.5], [0, 50]);
  const mainImageScale = useTransform(scrollYProgress, [0.1, 0.6], [0.9, 1.1]);
  const mainImageRotationX = useTransform(scrollYProgress, [0.1, 0.3], [0, 2]);

  // Thumbnail positions - properly spaced
  const thumb1PosX = useTransform(scrollYProgress, [0.2, 0.4], [-150, 0]);
  const thumb1PosY = useTransform(scrollYProgress, [0.2, 0.8, 1], [30, 0, -20]);
  const thumb1PosZ = useTransform(scrollYProgress, [0.2, 0.6], [0, 30]);

  const thumb2PosX = useTransform(scrollYProgress, [0.3, 0.5], [150, 0]);
  const thumb2PosY = useTransform(scrollYProgress, [0.3, 0.9, 1], [30, 0, -20]);
  const thumb2PosZ = useTransform(scrollYProgress, [0.3, 0.7], [0, 30]);
  const thumb2RotationX = useTransform(scrollYProgress, [0.3, 0.5], [0, 3]);
  const thumb2Scale = useTransform(scrollYProgress, [0.3, 0.7], [0.8, 1]);

  const thumb3PosX = useTransform(scrollYProgress, [0.4, 0.6], [-150, 0]);
  const thumb3PosY = useTransform(scrollYProgress, [0.4, 1, 1], [30, 0, -20]);
  const thumb3PosZ = useTransform(scrollYProgress, [0.4, 0.8], [0, 30]);

  const thumb4PosX = useTransform(scrollYProgress, [0.5, 0.7], [150, 0]);
  const thumb4PosY = useTransform(scrollYProgress, [0.5, 1, 1], [30, 0, -20]);
  const thumb4PosZ = useTransform(scrollYProgress, [0.5, 0.9], [0, 30]);
  const thumb4RotationX = useTransform(scrollYProgress, [0.5, 0.7], [0, -3]);
  const thumb4Scale = useTransform(scrollYProgress, [0.5, 0.9], [0.8, 1]);

  const thumb5PosX = useTransform(scrollYProgress, [0.6, 0.8], [-150, 0]);
  const thumb5PosY = useTransform(scrollYProgress, [0.6, 1, 1], [30, 0, -20]);
  const thumb5PosZ = useTransform(scrollYProgress, [0.6, 1], [0, 30]);

  const thumb6PosX = useTransform(scrollYProgress, [0.7, 0.9], [150, 0]);
  const thumb6PosY = useTransform(scrollYProgress, [0.7, 1, 1], [30, 0, -20]);
  const thumb6PosZ = useTransform(scrollYProgress, [0.7, 1], [0, 30]);
  const thumb6RotationX = useTransform(scrollYProgress, [0.7, 0.9], [0, 2]);
  const thumb6Scale = useTransform(scrollYProgress, [0.7, 1], [0.8, 1]);

  // Text animations
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.95, 1],
    [0, 1, 1, 0]
  );
  const titleY = useTransform(scrollYProgress, [0, 0.05], [100, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.05], [0.8, 1]);

  const subtitleOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.08, 0.92, 0.98],
    [0, 1, 1, 0]
  );
  const subtitleY = useTransform(scrollYProgress, [0.02, 0.08], [50, 0]);

  const images = [
    { src: "/LandingImages/1.jpg", alt: "Salon beauty z systemem rezerwacji" },
    { src: "/LandingImages/2.jpg", alt: "Panel administracyjny rezerwacji" },
    { src: "/LandingImages/3.jpg", alt: "Aplikacja mobilna dla klientów" },
    { src: "/LandingImages/4.jpg", alt: "Integracja z systemami" },
    { src: "/LandingImages/5.jpg", alt: "Analytics i raporty" },
    { src: "/LandingImages/6.jpg", alt: "Wsparcie i onboarding" },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0">
        <div className="shape-blob"></div>
        <div className="shape-circle"></div>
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
              Zobacz jak to działa
            </h2>
            <motion.p
              className="text-xl text-zinc-800 max-w-3xl mx-auto"
              style={{
                opacity: subtitleOpacity,
                y: subtitleY,
              }}
            >
              Platforma rezerwacji online, która łączy Twoją stronę z
              istniejącymi systemami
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
            {/* Main Image */}
            <motion.div
              className="mb-12"
              style={{
                translateX: mainImagePosX,
                translateY: mainImagePosY,
                translateZ: mainImagePosZ,
                scale: mainImageScale,
                rotateX: mainImageRotationX,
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

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto mb-8">
              {/* Thumbnail 1 */}
              <motion.button
                onClick={() => setActiveImage(0)}
                style={{
                  translateX: thumb1PosX,
                  translateY: thumb1PosY,
                  translateZ: thumb1PosZ,
                }}
                className="group"
              >
                <div
                  className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                    activeImage === 0
                      ? "ring-4 ring-blue-500 scale-105"
                      : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
                  }`}
                >
                  <Image
                    src={images[0].src}
                    alt={images[0].alt}
                    width={200}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeImage === 0
                        ? "bg-blue-500/20"
                        : "bg-black/0 hover:bg-black/10"
                    }`}
                  ></div>
                </div>
              </motion.button>

              {/* Thumbnail 2 */}
              <motion.button
                onClick={() => setActiveImage(1)}
                style={{
                  translateX: thumb2PosX,
                  translateY: thumb2PosY,
                  translateZ: thumb2PosZ,
                  rotateX: thumb2RotationX,
                  scale: thumb2Scale,
                }}
                className="group"
              >
                <div
                  className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                    activeImage === 1
                      ? "ring-4 ring-blue-500 scale-105"
                      : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
                  }`}
                >
                  <Image
                    src={images[1].src}
                    alt={images[1].alt}
                    width={200}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeImage === 1
                        ? "bg-blue-500/20"
                        : "bg-black/0 hover:bg-black/10"
                    }`}
                  ></div>
                </div>
              </motion.button>

              {/* Thumbnail 3 */}
              <motion.button
                onClick={() => setActiveImage(2)}
                style={{
                  translateX: thumb3PosX,
                  translateY: thumb3PosY,
                  translateZ: thumb3PosZ,
                }}
                className="group"
              >
                <div
                  className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                    activeImage === 2
                      ? "ring-4 ring-blue-500 scale-105"
                      : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
                  }`}
                >
                  <Image
                    src={images[2].src}
                    alt={images[2].alt}
                    width={200}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeImage === 2
                        ? "bg-blue-500/20"
                        : "bg-black/0 hover:bg-black/10"
                    }`}
                  ></div>
                </div>
              </motion.button>

              {/* Thumbnail 4 */}
              <motion.button
                onClick={() => setActiveImage(3)}
                style={{
                  translateX: thumb4PosX,
                  translateY: thumb4PosY,
                  translateZ: thumb4PosZ,
                  rotateX: thumb4RotationX,
                  scale: thumb4Scale,
                }}
                className="group"
              >
                <div
                  className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                    activeImage === 3
                      ? "ring-4 ring-blue-500 scale-105"
                      : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
                  }`}
                >
                  <Image
                    src={images[3].src}
                    alt={images[3].alt}
                    width={200}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeImage === 3
                        ? "bg-blue-500/20"
                        : "bg-black/0 hover:bg-black/10"
                    }`}
                  ></div>
                </div>
              </motion.button>

              {/* Thumbnail 5 */}
              <motion.button
                onClick={() => setActiveImage(4)}
                style={{
                  translateX: thumb5PosX,
                  translateY: thumb5PosY,
                  translateZ: thumb5PosZ,
                }}
                className="group"
              >
                <div
                  className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                    activeImage === 4
                      ? "ring-4 ring-blue-500 scale-105"
                      : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
                  }`}
                >
                  <Image
                    src={images[4].src}
                    alt={images[4].alt}
                    width={200}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeImage === 4
                        ? "bg-blue-500/20"
                        : "bg-black/0 hover:bg-black/10"
                    }`}
                  ></div>
                </div>
              </motion.button>

              {/* Thumbnail 6 */}
              <motion.button
                onClick={() => setActiveImage(5)}
                style={{
                  translateX: thumb6PosX,
                  translateY: thumb6PosY,
                  translateZ: thumb6PosZ,
                  rotateX: thumb6RotationX,
                  scale: thumb6Scale,
                }}
                className="group"
              >
                <div
                  className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                    activeImage === 5
                      ? "ring-4 ring-blue-500 scale-105"
                      : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
                  }`}
                >
                  <Image
                    src={images[5].src}
                    alt={images[5].alt}
                    width={200}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeImage === 5
                        ? "bg-blue-500/20"
                        : "bg-black/0 hover:bg-black/10"
                    }`}
                  ></div>
                </div>
              </motion.button>
            </div>

            {/* Image Description */}
            <motion.div
              className="text-center"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ImageSection;
