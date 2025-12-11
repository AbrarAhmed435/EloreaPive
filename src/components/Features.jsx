import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Features = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const features = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Premium Ingredients',
      description: 'Sourced from the finest suppliers worldwide, ensuring unparalleled quality and purity.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Dermatologically Tested',
      description: 'All products undergo rigorous testing to ensure safety and effectiveness for all skin types.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 002 2h2.945M15 11a3 3 0 11-6 0m6 0a3 3 0 10-6 0m6 0h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Eco-Friendly',
      description: 'Committed to sustainable practices and environmentally conscious packaging.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: 'Made With Royal Elegance',
      description: 'Every product reflects the sophistication and refinement of royal craftsmanship.',
    },
  ];

  return (
    <section
      id="features"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-charcoal"
    >
      <div className="max-w-7xl mx-auto">
        <div
          data-aos="fade-up"
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-elegant font-bold text-royal-gold mb-4">
            Why ELOREA PIVE?
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mb-4"></div>
          <p className="text-lg text-soft-cream/80 max-w-2xl mx-auto">
            Experience the difference that luxury, quality, and elegance make.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group relative bg-gradient-to-br from-charcoal/50 to-black/50 rounded-xl p-8 border border-royal-gold/20 hover:border-royal-gold/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-royal-gold/10"
            >
              {/* Icon */}
              <div className="text-royal-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-elegant font-semibold text-royal-gold mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-soft-cream/70 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative gold accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-royal-gold/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

