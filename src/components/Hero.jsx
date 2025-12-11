import React, { useEffect } from 'react';
import bgImg from "../assests/bg.jpeg"

const Hero = () => {
  useEffect(() => {
    // Simulating AOS init
    const elements = document.querySelectorAll('[data-aos]');
    elements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        el.style.transition = 'all 1s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100);
    });
  }, []);

  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image - LOWEST LAYER */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: bgImg ? `url(${bgImg})` : 'none',
          zIndex: 0
        }}
      />
      
      {/* Background Gradient Overlay - ABOVE IMAGE */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-pink-900/30 to-amber-900/40"
        style={{ zIndex: 1 }}
      />
      
      {/* Animated Gold Particles - ABOVE GRADIENT */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-amber-400 rounded-full opacity-60 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
            zIndex: 2
          }}
        />
      ))}
      
      {/* Content - TOP LAYER */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 
          className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 bg-clip-text text-transparent"
          data-aos="fade-up"
        >
          ELOREA PIVE
        </h1>
        
        <h2 
          className="text-3xl md:text-5xl font-light text-white mb-6"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Redefining Royal Beauty
        </h2>
        
        <p 
          className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          Luxury cosmetics crafted with elegance, purity, and excellence.
        </p>
        
        <button 
          onClick={scrollToProducts}
          className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:from-amber-500 hover:to-yellow-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          Explore Products
        </button>
      </div>
      
      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        data-aos="fade-up"
        data-aos-delay="800"
      >
        <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-amber-400 rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
};

export default Hero;