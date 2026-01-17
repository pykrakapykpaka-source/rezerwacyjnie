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
      <div className="bg-white/90 h-max backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300  mx-auto">
        <div className="flex flex-col md:flex-row xl:flex-col gap-8">
          <div className="relative w-full md:w-1/2 xl:w-full rounded-t-2xl overflow-hidden">
            <Image
              src={feature.image}
              alt={feature.title}
              width={400}
              height={225}
              className="w-full transition-transform duration-300"
              priority={index < 2}
            />
          </div>
          <div className="flex flex-col justify-center md:w-1/2 xl:w-full px-4 pb-4">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              {feature.title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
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
      image: "/DemoImages/1.png",
      title: "Szybkie wdrożenie",
      description: "Gotowy system w 1–3 dni. Integracja bez kodowania.",
    },
    {
      image: "/DemoImages/2.png",
      title: "Nowoczesny design",
      description: "Działa na każdej przeglądarce i urządzeniu.",
    },
    {
      image: "/DemoImages/3.png",
      title: "Bezpieczeństwo danych",
      description: "Zgodność z RODO, szyfrowanie danych klientów.",
    },
    {
      image: "/DemoImages/4.png",
      title: "Analityka rezerwacji",
      description: "Sprawdź, kto, kiedy i jak często rezerwuje.",
    },
    {
      image: "/DemoImages/5.png",
      title: "Wsparcie",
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
          <div className="gap-4 grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 ">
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
