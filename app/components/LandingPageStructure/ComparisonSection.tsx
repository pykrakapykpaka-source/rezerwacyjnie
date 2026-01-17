'use client';

import ScrollSection from './ScrollSection';

const ComparisonSection = () => {
  const comparisons = [
    {
      before: {
        title: 'Przed integracją',
        stats: ['5 rezerwacji/dzień', 'Ręczne wprowadzanie', '1 kanał rezerwacji', 'Brak synchronizacji'],
        color: 'text-red-500',
        bgColor: 'bg-red-50'
      },
      after: {
        title: 'Po integracji',
        stats: ['15 rezerwacji/dzień', 'Automatyczna synchronizacja', '2 kanały rezerwacji', 'Pełna integracja'],
        color: 'text-green-500',
        bgColor: 'bg-green-50'
      }
    }
  ];

  const improvements = [
    {
      icon: '📈',
      title: '300% wzrost rezerwacji',
      description: 'Średni wzrost rezerwacji po integracji z naszą platformą.'
    },
    {
      icon: '⏰',
      title: '80% oszczędność czasu',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco.'
    },
    {
      icon: '💰',
      title: '50% więcej przychodów',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit.'
    },
    {
      icon: '🎯',
      title: '100% satysfakcja klientów',
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 relative overflow-hidden">
      {/* Shape designs */}
      <div className="shape-blob"></div>
      <div className="shape-blob"></div>
      <div className="shape-circle"></div>
      <div className="shape-wave"></div>
      <div className="shape-dots"></div>
      <div className="shape-dots"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollSection effect="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
            📊 Przed i po integracji
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Zobacz, jak integracja z istniejącymi systemami przekształca Twój biznes - od ręcznego zarządzania do pełnej automatyzacji rezerwacji.
          </p>
        </ScrollSection>

        {/* Comparison Cards */}
        <ScrollSection effect="slide-up" delay={300} className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {comparisons.map((comparison, index) => (
              <div key={index} className="space-y-8">
                {/* Before */}
                <ScrollSection effect="slide-left" delay={400}>
                  <div className={`${comparison.before.bgColor} rounded-2xl p-8 shadow-xl border border-white/30`}>
                    <h3 className={`text-2xl font-bold mb-6 ${comparison.before.color}`}>
                      {comparison.before.title}
                    </h3>
                    <ul className="space-y-4">
                      {comparison.before.stats.map((stat, statIndex) => (
                        <li key={statIndex} className="flex items-center">
                          <span className="text-red-500 mr-3">✗</span>
                          <span className="text-gray-700">{stat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollSection>

                {/* After */}
                <ScrollSection effect="slide-right" delay={600}>
                  <div className={`${comparison.after.bgColor} rounded-2xl p-8 shadow-xl border border-white/30`}>
                    <h3 className={`text-2xl font-bold mb-6 ${comparison.after.color}`}>
                      {comparison.after.title}
                    </h3>
                    <ul className="space-y-4">
                      {comparison.after.stats.map((stat, statIndex) => (
                        <li key={statIndex} className="flex items-center">
                          <span className="text-green-500 mr-3">✓</span>
                          <span className="text-gray-700">{stat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollSection>
              </div>
            ))}
          </div>
        </ScrollSection>

        {/* Improvements */}
        <ScrollSection effect="slide-up" delay={800}>
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
              Konkretne korzyści
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Statystyki oparte na rzeczywistych wynikach naszych klientów po wdrożeniu systemu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {improvements.map((improvement, index) => (
              <ScrollSection key={index} effect="scale" delay={index * 150}>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20">
                  <div className="text-3xl mb-4">{improvement.icon}</div>
                  <h4 className="text-lg font-semibold mb-3 text-gray-800">{improvement.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{improvement.description}</p>
                </div>
              </ScrollSection>
            ))}
          </div>
        </ScrollSection>

        {/* Success Story */}
        <ScrollSection effect="fade" delay={900} className="mt-16">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white">
            <div className="text-center">
              <h3 className="!text-white text-2xl md:text-3xl font-bold mb-4">
                Salon Fryzjerski
              </h3>
              <p className="text-lg mb-6 opacity-90">
                "Po integracji z istniejącym systemem nasze rezerwacje wzrosły o 300% w pierwszym miesiącu. 
                Klienci mogą teraz rezerwować przez oba systemy, a my oszczędzamy 3 godziny dziennie 
                na ręcznym wprowadzaniu rezerwacji."
              </p>
              <div className="text-sm opacity-75">
                - Anna Kowalska, właścicielka salonu "Elegance"
              </div>
            </div>
          </div>
        </ScrollSection>
      </div>
    </section>
  );
};

export default ComparisonSection; 