"use client";

import ScrollSection from "./ScrollSection";

const BlogSection = () => {
  const articles = [
    {
      title:
        "Jak salon kosmetyczny zwiększył liczbę rezerwacji o 300% w 2 tygodnie",
      excerpt:
        'Poznaj historię salonu "Elegance" i dowiedz się, jak wdrożenie systemu rezerwacji online przełożyło się na konkretne wyniki.',
      category: "Case Study",
      readTime: "5 min",
      image: "💄",
    },
    {
      title:
        "Porównanie systemów rezerwacyjnych: Rezerwacyjnie vs kalendarz papierowy",
      excerpt:
        "Analiza kosztów, czasu i efektywności - sprawdź, dlaczego warto przejść na system cyfrowy.",
      category: "Analiza",
      readTime: "8 min",
      image: "📊",
    },
    {
      title:
        "Najczęstsze błędy przy wdrażaniu systemów rezerwacji (i jak ich uniknąć)",
      excerpt:
        "Praktyczne wskazówki od ekspertów, które pomogą Ci uniknąć problemów podczas wdrażania.",
      category: "Poradnik",
      readTime: "6 min",
      image: "⚠️",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-wave"></div>
      <div className="shape-circle"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-500 bg-clip-text text-transparent">
            Blog
          </h2>
          <p className="text-xl text-zinc-800 max-w-3xl mx-auto">
            Praktyczne wskazówki, case studies i porady ekspertów - wszystko, co
            pomoże Ci zwiększyć rezerwacje online.
          </p>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <ScrollSection key={index} effect="slide-up" delay={index * 200}>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl mb-4">{article.image}</div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-semibold rounded-full">
                    {article.category}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {article.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800 leading-tight">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {article.excerpt}
                </p>
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200">
                  Czytaj więcej →
                </button>
              </div>
            </ScrollSection>
          ))}
        </div>

        <ScrollSection effect="fade" delay={800} className="text-center mt-12">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
            <h3 className="!text-white text-2xl md:text-3xl font-bold mb-4">
              📚 Chcesz więcej praktycznych wskazówek?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Zapisz się do newslettera i otrzymuj najnowsze artykuły o
              zwiększaniu rezerwacji online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Twój adres email"
                className="border-2 border-white text-white px-6 py-3 rounded-lg text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Zapisz się
              </button>
            </div>
          </div>
        </ScrollSection>
      </div>
    </section>
  );
};

export default BlogSection;
