"use client";

import { useState } from "react";
import Image from "next/image";

const ImageSection = () => {
  const [activeImage, setActiveImage] = useState(0);

  const images = [
    { src: "/DemoImages/7.png", alt: "Salon beauty z systemem rezerwacji" },
    { src: "/DemoImages/8.png", alt: "Panel administracyjny rezerwacji" },
    { src: "/DemoImages/9.png", alt: "Aplikacja mobilna dla klientów" },
    { src: "/DemoImages/10.png", alt: "Integracja z systemami" },
    { src: "/DemoImages/11.png", alt: "Analytics i raporty" },
    { src: "/logo.png", alt: "Wsparcie i onboarding" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-dots"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Zobacz jak to działa
          </h2>
          <p className="text-xl text-zinc-800 max-w-3xl mx-auto">
            Platforma rezerwacji online, która łączy Twoją stronę z istniejącymi
            systemami
          </p>
        </div>

        {/* Main Image Display */}
        <div className="mb-8">
          <div className="relative max-w-4xl mx-auto flex items-center justify-center">
            <div className="py-12 my-12 aspect-video rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
              <Image
                src={images[activeImage].src}
                alt={images[activeImage].alt}
                width={1200}
                height={675}
                className="w-full h-auto transition-all duration-500"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>

        {/* Image Thumbnails */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                activeImage === index
                  ? "ring-4 ring-blue-500 scale-105"
                  : "hover:scale-105 hover:ring-2 hover:ring-blue-300"
              }`}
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
            </button>
          ))}
        </div>

        {/* Image Descriptions */}
        <div className="mt-8 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {images[activeImage].alt}
          </h3>
          <p className="text-gray-600">
            Kliknij na miniaturę, aby zobaczyć więcej szczegółów
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImageSection;
