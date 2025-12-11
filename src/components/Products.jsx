import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ProductCard = ({ product, index }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="group relative bg-gradient-to-br from-charcoal to-black rounded-xl overflow-hidden border border-royal-gold/20 hover:border-royal-gold/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-royal-gold/20"
    >
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-royal-gold/10 to-transparent">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-soft-cream/5 to-royal-gold/5">
            <svg
              className="w-24 h-24 text-royal-gold/30"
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
        )}
        {/* Gold overlay on hover */}
        <div className="absolute inset-0 bg-royal-gold/0 group-hover:bg-royal-gold/10 transition-all duration-300"></div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl font-elegant font-semibold text-royal-gold mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-soft-cream/70 mb-4 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-royal-gold">
            {product.price}
          </span>
          <button className="px-6 py-2 bg-royal-gold text-black font-semibold rounded-lg hover:bg-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-royal-gold/50">
            Buy Now
          </button>
        </div>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-royal-gold/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

const Products = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const products = [
    {
      id: 1,
      name: 'Royal Elixir Serum',
      description: 'Premium anti-aging serum with gold particles and rare botanical extracts.',
      price: '$149',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    },
    {
      id: 2,
      name: 'Luxury Lip Collection',
      description: 'Velvet matte lipsticks in regal shades, enriched with nourishing oils.',
      price: '$89',
      image: 'https://images.unsplash.com/photo-1583241805004-44f8e99fb9ce?w=400&h=400&fit=crop',
    },
    {
      id: 3,
      name: 'Crown Eye Palette',
      description: 'Elegant eyeshadow palette with 12 royal-inspired shades and gold accents.',
      price: '$129',
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop',
    },
    {
      id: 4,
      name: 'Pearl Glow Foundation',
      description: 'Luminous foundation with SPF protection and a flawless finish.',
      price: '$119',
      image: 'https://images.unsplash.com/photo-1522338247332-0c0b422b3076?w=400&h=400&fit=crop',
    },
    {
      id: 5,
      name: 'Royal Perfume',
      description: 'Exclusive fragrance blend of rare flowers and precious woods.',
      price: '$199',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    },
    {
      id: 6,
      name: 'Diamond Face Mask',
      description: 'Luxury face mask with diamond powder and gold-infused formula.',
      price: '$79',
      image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400&h=400&fit=crop',
    },
  ];

  return (
    <section
      id="products"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-charcoal to-black"
    >
      <div className="max-w-7xl mx-auto">
        <div
          data-aos="fade-up"
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-elegant font-bold text-royal-gold mb-4">
            Our Products
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mb-4"></div>
          <p className="text-lg text-soft-cream/80 max-w-2xl mx-auto">
            Discover our exquisite collection of luxury cosmetics, each crafted
            with royal elegance and premium ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

