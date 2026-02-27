import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiSparkles } from 'react-icons/hi'
import { gsap } from 'gsap'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const Home = () => {
  const featuredProducts = products.slice(0, 4)
  const buttonRef = useRef(null)

  // ✅ Magic Effect - Neon Button
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(0, 102, 255, 1) 0%, rgba(0, 102, 255, 0.6) 50%, transparent 100%);
        box-shadow: 0 0 15px #0066ff;
        pointer-events: none;
        z-index: 10;
        left: ${x}px;
        top: ${y}px;
        transform: translate(-50%, -50%);
      `;
      button.appendChild(particle);
      
      gsap.to(particle, {
        x: (Math.random() - 0.5) * 300,
        y: (Math.random() - 0.5) * 300,
        scale: 0,
        opacity: 0,
        rotation: Math.random() * 360,
        duration: 1.5 + Math.random(),
        ease: 'power2.out',
        onComplete: () => particle.remove()
      });
    };

    const handleMouseEnter = (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      for (let i = 0; i < 12; i++) {
        setTimeout(() => createParticle(x, y), i * 30);
      }
      
      gsap.to(button, {
        scale: 1.08,
        boxShadow: '0 0 30px #0066ff',
        duration: 0.3,
        ease: 'back.out(1.7)'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        scale: 1,
        boxShadow: '0 0 20px #0066ff',
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const handleClick = (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: absolute;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(0, 102, 255, 0.8) 0%, transparent 70%);
        transform: translate(-50%, -50%) scale(0);
        pointer-events: none;
        z-index: 5;
        left: ${x}px;
        top: ${y}px;
        box-shadow: 0 0 30px #0066ff;
      `;
      button.appendChild(ripple);
      
      gsap.to(ripple, {
        scale: 25,
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out',
        onComplete: () => ripple.remove()
      });
      
      for (let i = 0; i < 20; i++) {
        setTimeout(() => createParticle(x, y), i * 20);
      }
    };

    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);
    button.addEventListener('click', handleClick);

    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
      button.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-dark-bg"
    >
      <Hero />
      
      {/* Featured Products Section - Spacing Adjusted */}
      <section className="py-12 md:py-16 lg:py-20 bg-dark-bg relative overflow-hidden">
        {/* Background Glow Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-neon-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-10 lg:mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-neon-blue-500/10 px-3 py-1 md:px-4 md:py-2 rounded-full neon-border mb-3 md:mb-4">
              <HiSparkles className="w-4 h-4 md:w-5 md:h-5 text-neon-blue-500" />
              <span className="text-xs md:text-sm text-neon-blue-500 font-medium">Premium Collection</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-4">
              Featured <span className="neon-text">Products</span>
            </h2>
            
            <p className="text-base md:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Discover our most popular styles, handpicked just for you
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          {/* Explore Button - Reduced Top Margin */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-8 md:mt-10 lg:mt-12"
          >
            <Link
              ref={buttonRef}
              to="/shop"
              className="relative inline-flex items-center space-x-2 md:space-x-3 bg-neon-blue-500 text-white px-6 md:px-8 lg:px-10 py-3 md:py-4 lg:py-5 rounded-lg md:rounded-xl font-semibold transition-all duration-300 group overflow-hidden"
              style={{
                boxShadow: '0 0 20px #0066ff, 0 0 40px rgba(0, 102, 255, 0.3)'
              }}
            >
              {/* Animated background lines */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </div>
              
              {/* Neon glow overlay */}
              <div className="absolute inset-0 bg-neon-blue-400/20 animate-pulse"></div>
              
              {/* Border glow */}
              <div className="absolute -inset-0.5 bg-neon-blue-500 rounded-lg md:rounded-xl blur-md opacity-50 group-hover:opacity-80 transition duration-300"></div>
              
              {/* Content */}
              <span className="relative z-10 text-sm md:text-base lg:text-lg">Explore All Products</span>
              <HiArrowRight className="relative z-10 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            
            <p className="text-xs md:text-sm text-gray-500 mt-2 md:mt-3 lg:mt-4">
              Browse our complete collection of <span className="text-neon-blue-500 font-medium">{products.length}+</span> premium products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Section - Immediately After with Reduced Gap */}
      <section className="py-10 md:py-8 lg:py-8 bg-card-bg relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-neon-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-8 md:mb-10 lg:mb-12"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-4">
              Shop by <span className="neon-text">Category</span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-400">
              Find exactly what you're looking for
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
            {[
              { name: 'Summer', icon: '☀️', color: 'from-yellow-500 to-orange-500' },
              { name: 'Winter', icon: '❄️', color: 'from-blue-400 to-cyan-400' },
              { name: 'Running', icon: '🏃', color: 'from-green-500 to-emerald-500' },
              { name: 'Sport', icon: '⚽', color: 'from-purple-500 to-pink-500' }
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="relative aspect-square rounded-xl md:rounded-2xl overflow-hidden cursor-pointer group"
              >
                {/* Background Image */}
                <img
                  src={`https://images.unsplash.com/photo-${
                    index === 0 ? '1542291026-7eec264c27ff' :
                    index === 1 ? '1520637581860-3c1f5d43ec5f' :
                    index === 2 ? '1608231387042-66d1773070a5' :
                    '1606107557195-0e29a4b5b4aa'
                  }?w=500&auto=format&fit=crop`}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-70 transition-opacity`}></div>
                
                {/* Neon Border on Hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-blue-500 rounded-xl md:rounded-2xl transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,102,255,0.5)]"></div>
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <span className="text-3xl md:text-4xl mb-1 md:mb-2 transform group-hover:scale-110 transition-transform">
                    {category.icon}
                  </span>
                  <span className="text-lg md:text-xl lg:text-2xl font-bold drop-shadow-lg">
                    {category.name}
                  </span>
                  <span className="text-xs md:text-sm mt-1 md:mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop Now →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Browse All Categories Link - Reduced Margin */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-6 md:mt-8 lg:mt-10"
          >
            <Link
              to="/shop"
              className="inline-flex items-center space-x-2 text-neon-blue-500 font-semibold hover:text-neon-blue-400 transition-colors group text-sm md:text-base"
            >
              <span>Browse All Categories</span>
              <HiArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section - Reduced Padding */}
      <section className="py-10 md:py-8 lg:py-8 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
            {[
              { title: 'Free Shipping', desc: 'On orders over $100', icon: '🚚' },
              { title: '24/7 Support', desc: 'Dedicated customer service', icon: '💬' },
              { title: 'Money Back', desc: '30-day return policy', icon: '💰' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="neon-card text-center group hover:border-neon-blue-500 p-4 md:p-5 lg:p-6"
              >
                <div className="text-3xl md:text-4xl mb-2 md:mb-3 lg:mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-base md:text-lg lg:text-xl font-semibold text-white mb-1 md:mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-400">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section - Optional fill space */}
      <section className="py-6 md:py-8 bg-gradient-to-r from-neon-blue-500/10 to-neon-purple-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Stay in the Loop</h3>
          <p className="text-sm md:text-base text-gray-400 mb-4">Get exclusive offers and updates</p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-2 rounded-lg bg-card-bg border border-neon-blue-500/30 text-white focus:outline-none focus:border-neon-blue-500 text-sm"
            />
            <button className="neon-button text-sm whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </motion.div>
  )
}

export default Home