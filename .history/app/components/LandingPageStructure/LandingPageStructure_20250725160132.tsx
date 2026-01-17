"use client";

import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import ImageSection from "./ImageSection";
import TestimonialsSection from "./TestimonialsSection";
import CTASection from "./CTASection";
import ScrollProgress from "./ScrollProgress";
import StickySection from "./StickySection";
import CountingSection from "./CountingSection";
import SystemIntegrationSection from "./BooksyIntegrationSection";
import ProcessSection from "./ProcessSection";
import ComparisonSection from "./ComparisonSection";
import BlogSection from "./BlogSection";

const LandingPageStructure = () => {
  return (
    <>
      <ScrollProgress />

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 ">
        <FeaturesSection />
      </div>

      {/* Image Section */}
      <ImageSection />

      {/* Counting Section */}
      <CountingSection />

      {/* System Integration Section */}
      <SystemIntegrationSection />

      {/* Process Section */}
      <ProcessSection />

      {/* Comparison Section */}
      <ComparisonSection />

      {/* Blog Section */}
      <BlogSection />

      {/* Sticky Section with Parallax */}
      <StickySection>
        <div className="min-h-screen flex items-center justify-center relative">
          {/* Background shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="shape-blob"
              style={{ opacity: "0.1", filter: "blur(40px)" }}
            ></div>
            <div className="shape-circle" style={{ opacity: "0.05" }}></div>
            <div className="shape-dots" style={{ opacity: "0.3" }}></div>
            <div className="shape-dots" style={{ opacity: "0.2" }}></div>
          </div>

          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
                Integracja z istniejącymi systemami
              </h2>
              <p className="text-xl md:text-2xl text-zinc-800 mb-12 max-w-3xl mx-auto">
                Odkryj, jak nasi klienci zwiększają swoje rezerwacje i
                oszczędzają czas dzięki inteligentnej integracji z istniejącymi
                systemami.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    Łatwa integracja
                  </h3>
                  <p className="text-gray-600">
                    Połącz swój system w kilka kliknięć
                  </p>
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="w-6 h-6 bg-green-500 rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    Automatyczna synchronizacja
                  </h3>
                  <p className="text-gray-600">Zero ręcznej pracy</p>
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    Więcej rezerwacji
                  </h3>
                  <p className="text-gray-600">Nawet o 300% wzrost</p>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="w-8 h-16 border-2 border-gray-400 rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </StickySection>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer-like section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        {/* Shape designs for footer */}
        <div
          className="shape-blob"
          style={{ opacity: "0.05", filter: "blur(60px)" }}
        ></div>
        <div className="shape-circle" style={{ opacity: "0.03" }}></div>
        <div className="shape-dots" style={{ opacity: "0.2" }}></div>
        <div className="shape-dots" style={{ opacity: "0.2" }}></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h3 className="!text-white text-3xl md:text-4xl font-bold mb-6">
            Rezerwacyjnie.pl
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Platforma rezerwacji online, która łączy Twoją stronę z istniejącymi
            systemami. Zwiększ rezerwacje, oszczędzaj czas, rozwijaj biznes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300">
              Rozpocznij darmowe demo
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
              Skontaktuj się z nami
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default LandingPageStructure;
