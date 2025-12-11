import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      id="about"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-charcoal"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Image */}
          <div data-aos="fade-right" className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-royal-gold/20">
              <div className="aspect-square bg-gradient-to-br from-royal-gold/20 to-transparent flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-full h-full bg-gradient-to-br from-soft-cream/10 to-royal-gold/10 rounded-xl border border-royal-gold/30 flex items-center justify-center">
                    <svg
                      className="w-32 h-32 text-royal-gold/50"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Placeholder text */}
              <div className="absolute bottom-4 left-4 right-4 text-xs text-soft-cream/50 text-center">
                Luxury Cosmetic Products
              </div>
            </div>
            {/* Decorative gold accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-royal-gold/10 rounded-full blur-2xl"></div>
          </div>

          {/* Right Side - Content */}
          <div data-aos="fade-left" className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-elegant font-bold text-royal-gold mb-6">
              Our Story
            </h2>
            <div className="w-20 h-0.5 bg-gradient-to-r from-royal-gold to-transparent mb-6"></div>
            <p className="text-lg text-soft-cream/90 leading-relaxed">
              At ELOREA PIVE, we believe that beauty is an art form, and every
              product we create is a masterpiece. Our journey began with a
              vision to redefine luxury cosmetics by combining timeless elegance
              with modern innovation.
            </p>
            <p className="text-lg text-soft-cream/90 leading-relaxed">
              We source only the finest premium ingredients from around the
              world, ensuring that each product meets our uncompromising
              standards of purity and excellence. Every formulation is crafted
              with meticulous attention to detail, reflecting the royal elegance
              that defines our brand.
            </p>
            <p className="text-lg text-soft-cream/90 leading-relaxed">
              ELOREA PIVE is more than a cosmetics brand—it's a celebration of
              luxury, a testament to quality, and an invitation to experience
              beauty in its most refined form.
            </p>
            <div className="pt-6">
              <div className="inline-flex items-center space-x-2 text-royal-gold">
                <span className="text-sm uppercase tracking-wider">Discover More</span>
                <svg
                  className="w-5 h-5 animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

