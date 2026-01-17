"use client";

import Image from "next/image";

const FeatureCard = ({
  feature,
  index,
}: {
  feature: { image: string; title: string; description: string };
  index: number;
}) => {
  return (
    <div className="group">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="relative aspect-video w-full md:w-1/2 rounded-lg overflow-hidden">
            <Image
              src={feature.image}
              alt={feature.title}
              width={400}
              height={225}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
    </div>
  );
};

const FeaturesSection = () => {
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
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-pink-50">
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
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-20">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Dlaczego Rezerwacyjnie.pl?
            </h2>
            <p className="text-xl text-zinc-800 max-w-3xl mx-auto">
              Platforma zaprojektowana z myślą o szybkim uruchomieniu i
              maksymalnej efektywności Twojego biznesu.
            </p>
          </div>

          {/* Features Container */}
          <div className="space-y-12">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
