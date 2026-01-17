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

  // 3D Transform values
  const scale = useTransform(scrollYProgress, [0.2, 0.6, 1], [0, 1.5, 25]);
  const rotateX = useTransform(scrollYProgress, [0.1, 0.7, 1], [0, 8, 9.3]);
  const rotateY = useTransform(scrollYProgress, [0.4, 0.6], [0, 3]);
  const rotateZ = useTransform(scrollYProgress, [0.4, 0.6, 1], [0, 3, 6]);

  // Main image transforms
  const mainImagePosX = useTransform(scrollYProgress, [0.1, 0.3], [0, 0]);
  const mainImagePosY = useTransform(
    scrollYProgress,
    [0.1, 0.7, 1],
    [1, 0, -8]
  );
  const mainImagePosZ = useTransform(scrollYProgress, [0.1, 0.5], [1, 2.8]);
  const mainImageScale = useTransform(scrollYProgress, [0.1, 0.6], [1, 2]);
  const mainImageRotationX = useTransform(scrollYProgress, [0.1, 0.3], [0, 2]);

  // Thumbnail positions
  const thumb1PosX = useTransform(scrollYProgress, [0.2, 0.4], [0, 0]);
  const thumb1PosY = useTransform(scrollYProgress, [0.2, 0.8, 1], [1, 0, -6]);
  const thumb1PosZ = useTransform(scrollYProgress, [0.2, 0.6], [1, 2.5]);

  const thumb2PosX = useTransform(scrollYProgress, [0.2, 0.4], [0, 0]);
  const thumb2PosY = useTransform(scrollYProgress, [0.2, 0.7], [0, -5]);
  const thumb2PosZ = useTransform(scrollYProgress, [0.2, 0.7], [0, 1.8]);
  const thumb2RotationX = useTransform(scrollYProgress, [0.2, 0.4], [0, 1.5]);
  const thumb2Scale = useTransform(scrollYProgress, [0.2, 0.7], [1, 1.8]);

  const thumb3PosX = useTransform(scrollYProgress, [0.3, 0.5], [0, 0]);
  const thumb3PosY = useTransform(scrollYProgress, [0.3, 0.9, 1], [1, 0, -4]);
  const thumb3PosZ = useTransform(scrollYProgress, [0.3, 0.7], [1, 2.2]);

  const thumb4PosX = useTransform(scrollYProgress, [0.3, 0.5], [0, 0]);
  const thumb4PosY = useTransform(scrollYProgress, [0.3, 0.8], [0, -3]);
  const thumb4PosZ = useTransform(scrollYProgress, [0.3, 0.8], [0, 1.5]);
  const thumb4RotationX = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const thumb4Scale = useTransform(scrollYProgress, [0.3, 0.8], [1, 1.6]);

  const thumb5PosX = useTransform(scrollYProgress, [0.4, 0.6], [0, 0]);
  const thumb5PosY = useTransform(scrollYProgress, [0.4, 1, 1], [1, 0, -2]);
  const thumb5PosZ = useTransform(scrollYProgress, [0.4, 0.8], [1, 1.8]);

  const thumb6PosX = useTransform(scrollYProgress, [0.4, 0.6], [0, 0]);
  const thumb6PosY = useTransform(scrollYProgress, [0.4, 0.9], [0, -1]);
  const thumb6PosZ = useTransform(scrollYProgress, [0.4, 0.9], [0, 1.2]);
  const thumb6RotationX = useTransform(scrollYProgress, [0.4, 0.6], [0, 0.5]);
  const thumb6Scale = useTransform(scrollYProgress, [0.4, 0.9], [1, 1.4]);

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

  const images = [
    { src: "/LandingImages/1.jpg", alt: "Salon beauty z systemem rezerwacji" },
    { src: "/LandingImages/2.jpg", alt: "Panel administracyjny rezerwacji" },
    { src: "/LandingImages/3.jpg", alt: "Aplikacja mobilna dla klientów" },
    { src: "/LandingImages/4.jpg", alt: "Integracja z systemami" },
    { src: "/LandingImages/5.jpg", alt: "Analytics i raporty" },
    { src: "/LandingImages/6.jpg", alt: "Wsparcie i onboarding" },
  ];

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Shape designs */}
        <div className="shape-blob"></div>
        <div className="shape-circle"></div>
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
              Zobacz jak to działa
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
              Platforma rezerwacji online, która łączy Twoją stronę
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
              z istniejącymi systemami
            </div>
          </motion.h4>
        </div>
      </section>

      <motion.div
        className="absolute left-0 top-0 h-[700vh] w-screen"
        ref={mainWrapper}
      >
        {/* Main Image */}
        <motion.div
          style={{
            translateX: mainImagePosX,
            translateY: mainImagePosY,
            translateZ: mainImagePosZ,
            scale: mainImageScale,
            rotateX: mainImageRotationX,
          }}
          className="fixed top-1/3 left-1/2 transform -translate-x-1/2 z-[400]"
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

        {/* Thumbnail 1 */}
        <motion.button
          onClick={() => setActiveImage(0)}
          style={{
            translateX: thumb1PosX,
            translateY: thumb1PosY,
            translateZ: thumb1PosZ,
          }}
          className="fixed top-1/4 left-1/6 z-[400]"
        >
          <div
            className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 w-32 h-20 ${
              activeImage === 0
                ? "ring-4 ring-blue-500 scale-105"
                : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
            }`}
          >
            <Image
              src={images[0].src}
              alt={images[0].alt}
              width={128}
              height={80}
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
          className="fixed top-1/3 right-1/6 z-[400]"
        >
          <div
            className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 w-32 h-20 ${
              activeImage === 1
                ? "ring-4 ring-blue-500 scale-105"
                : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
            }`}
          >
            <Image
              src={images[1].src}
              alt={images[1].alt}
              width={128}
              height={80}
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
          className="fixed top-1/2 left-1/8 z-[400]"
        >
          <div
            className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 w-32 h-20 ${
              activeImage === 2
                ? "ring-4 ring-blue-500 scale-105"
                : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
            }`}
          >
            <Image
              src={images[2].src}
              alt={images[2].alt}
              width={128}
              height={80}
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
          className="fixed top-1/2 right-1/8 z-[400]"
        >
          <div
            className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 w-32 h-20 ${
              activeImage === 3
                ? "ring-4 ring-blue-500 scale-105"
                : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
            }`}
          >
            <Image
              src={images[3].src}
              alt={images[3].alt}
              width={128}
              height={80}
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
          className="fixed top-2/3 left-1/4 z-[400]"
        >
          <div
            className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 w-32 h-20 ${
              activeImage === 4
                ? "ring-4 ring-blue-500 scale-105"
                : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
            }`}
          >
            <Image
              src={images[4].src}
              alt={images[4].alt}
              width={128}
              height={80}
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
          className="fixed top-2/3 right-1/4 z-[400]"
        >
          <div
            className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 w-32 h-20 ${
              activeImage === 5
                ? "ring-4 ring-blue-500 scale-105"
                : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
            }`}
          >
            <Image
              src={images[5].src}
              alt={images[5].alt}
              width={128}
              height={80}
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

        {/* Image Description */}
        <motion.div
          style={{
            opacity: h1TextOpacity,
            translateX: h1TextTranslateX,
            translateY: h1TextTranslateY,
          }}
          className="fixed bottom-1/4 left-1/2 transform -translate-x-1/2 z-[500] text-center"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg shadow-lg">
            {images[activeImage].alt}
          </h3>
          <p className="text-gray-600 bg-white/90 backdrop-blur-sm px-6 py-2 rounded-lg shadow-lg">
            Kliknij na miniaturę, aby zobaczyć więcej szczegółów
          </p>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ImageSection;
