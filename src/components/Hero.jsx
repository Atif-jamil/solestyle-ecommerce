import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowDown, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { gsap } from 'gsap'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentImage, setCurrentImage] = useState(0)
  
  // Buttons ke liye refs
  const shopNowButtonRef = useRef(null)
  const scrollButtonRef = useRef(null)
  const prevButtonRef = useRef(null)
  const nextButtonRef = useRef(null)
  
  const headlines = [
    "Step Into Style",
    "Walk With Confidence",
    "Your Journey Begins Here",
    "Experience Comfort"
  ]

  // Background images array
  const backgroundImages = [
    'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1600',  // Running shoes
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600',      // Red Nike
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1600',   // Adidas
    'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600'       // Jordans
  ]

  // Auto-slide for headlines
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % headlines.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  // Auto-slide for background images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length)
    }, 5000) // Har 5 second mein image change
    return () => clearInterval(timer)
  }, [])

  // Magic Effect - Shop Now Button
  useEffect(() => {
    const button = shopNowButtonRef.current;
    if (!button) return;

    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(59, 130, 246, 1) 0%, rgba(59, 130, 246, 0.5) 50%, transparent 100%);
        pointer-events: none;
        z-index: 20;
        left: ${x}px;
        top: ${y}px;
        transform: translate(-50%, -50%);
      `;
      button.appendChild(particle);
      
      gsap.to(particle, {
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
        scale: 0,
        opacity: 0,
        duration: 1 + Math.random(),
        ease: 'power2.out',
        onComplete: () => {
          particle.remove();
        }
      });
    };

    const handleMouseEnter = (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          createParticle(x, y);
        }, i * 50);
      }
      
      gsap.to(button, {
        scale: 1.05,
        duration: 0.5,
        ease: 'back.out(1.7)'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        scale: 1,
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
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, transparent 70%);
        transform: translate(-50%, -50%) scale(0);
        pointer-events: none;
        z-index: 15;
        left: ${x}px;
        top: ${y}px;
      `;
      button.appendChild(ripple);
      
      gsap.to(ripple, {
        scale: 20,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => {
          ripple.remove();
        }
      });
      
      for (let i = 0; i < 12; i++) {
        setTimeout(() => {
          createParticle(x, y);
        }, i * 30);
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

  // Magic Effect - Scroll Button
  useEffect(() => {
    const button = scrollButtonRef.current;
    if (!button) return;

    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.5) 50%, transparent 100%);
        pointer-events: none;
        z-index: 20;
        left: ${x}px;
        top: ${y}px;
        transform: translate(-50%, -50%);
      `;
      button.appendChild(particle);
      
      gsap.to(particle, {
        x: (Math.random() - 0.5) * 100,
        y: (Math.random() - 0.5) * 100,
        scale: 0,
        opacity: 0,
        duration: 0.8 + Math.random(),
        ease: 'power2.out',
        onComplete: () => {
          particle.remove();
        }
      });
    };

    const handleMouseEnter = (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          createParticle(x, y);
        }, i * 30);
      }
      
      gsap.to(button, {
        scale: 1.2,
        duration: 0.3,
        ease: 'back.out(1.7)'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Magic Effect - Navigation Buttons
  const addButtonEffect = (buttonRef) => {
    useEffect(() => {
      const button = buttonRef.current;
      if (!button) return;

      const handleMouseEnter = () => {
        gsap.to(button, {
          scale: 1.1,
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          duration: 0.3,
          ease: 'back.out(1.7)'
        });
      };

      const handleMouseLeave = () => {
        gsap.to(button, {
          scale: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          duration: 0.3,
          ease: 'power2.out'
        });
      };

      button.addEventListener('mouseenter', handleMouseEnter);
      button.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        button.removeEventListener('mouseenter', handleMouseEnter);
        button.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, []);
  };

  addButtonEffect(prevButtonRef);
  addButtonEffect(nextButtonRef);

  // Manual image navigation
  const goToPrevImage = () => {
    setCurrentImage((prev) => (prev - 1 + backgroundImages.length) % backgroundImages.length);
  };

  const goToNextImage = () => {
    setCurrentImage((prev) => (prev + 1) % backgroundImages.length);
  };

  const goToImage = (index) => {
    setCurrentImage(index);
  };

  return (
    <div className="relative h-screen min-h-[600px] max-h-[800px] overflow-hidden">
      {/* Background Images Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${backgroundImages[currentImage]})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        ref={prevButtonRef}
        onClick={goToPrevImage}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-black/50 text-white rounded-full hover:bg-blue-600/80 transition-all duration-300"
      >
        <HiChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        ref={nextButtonRef}
        onClick={goToNextImage}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-black/50 text-white rounded-full hover:bg-blue-600/80 transition-all duration-300"
      >
        <HiChevronRight className="w-6 h-6" />
      </button>

      {/* Image Indicators */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToImage(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentImage === index 
                ? 'w-8 bg-blue-600' 
                : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center z-10">
        <div className="text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            SOLE<span className="text-blue-500">STYLE</span>
          </motion.h1>
          
          <div className="h-24 md:h-32 mb-6">
            <AnimatePresence mode="wait">
              <motion.h2
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-5xl font-light"
              >
                {headlines[currentSlide]}
              </motion.h2>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-gray-200 mb-8 max-w-2xl"
          >
            Discover the perfect pair for every occasion. From running to casual, 
            we've got your feet covered with the latest trends and timeless classics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              ref={shopNowButtonRef}
              to="/shop"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg overflow-hidden transition-all hover:bg-blue-700 hover:scale-105 hover:shadow-xl hover:shadow-blue-600/25"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-blue-400/20 animate-pulse"></div>
              
              {/* Border glow */}
              <div className="absolute -inset-0.5 bg-blue-500 rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
              
              <span className="relative z-10">Shop Now</span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
                style={{ opacity: 0.2 }}
              />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator with Magic Effect */}
      <motion.div
        ref={scrollButtonRef}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white cursor-pointer z-10 p-3 rounded-full hover:bg-white/10 transition-all"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <HiArrowDown className="w-8 h-8" />
      </motion.div>
    </div>
  )
}

export default Hero