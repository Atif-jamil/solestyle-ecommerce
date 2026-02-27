import React from 'react'
import { motion } from 'framer-motion'
import { FaShippingFast, FaShieldAlt, FaHeadset, FaUndo } from 'react-icons/fa'
import pic from '../assets/images/our story.png';

const About = () => {
  const features = [
    {
      icon: <FaShippingFast className="w-8 h-8" />,
      title: "Free Shipping",
      description: "Free worldwide shipping on all orders over $100"
    },
    {
      icon: <FaShieldAlt className="w-8 h-8" />,
      title: "Secure Payment",
      description: "Your payment information is encrypted and secure"
    },
    {
      icon: <FaHeadset className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for your needs"
    },
    {
      icon: <FaUndo className="w-8 h-8" />,
      title: "Easy Returns",
      description: "30-day return policy for unworn shoes"
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-20"
    >
      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[400px] bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">About SOLESTYLE</h1>
            <p className="text-lg md:text-xl max-w-2xl">
              We're on a mission to provide the best footwear for every step of your journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section - Perfectly Balanced */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            
            {/* Left Side - Text - Full Height */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center h-full"
            >
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 px-3 py-1.5 md:px-4 md:py-2 rounded-full w-fit mb-4">
                <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm md:text-base">ABOUT OUR STORY</span>
                <div className="flex items-center ml-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xs md:text-sm">★</span>
                  ))}
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                SOLESTYLE
              </h2>
              
              {/* Year */}
              <div className="flex items-center mb-4">
                <span className="text-lg md:text-xl font-bold text-blue-600 border-l-4 border-blue-600 pl-3">
                  SINCE 2020
                </span>
              </div>

              {/* Description - Exactly image ke barabar length */}
              <div className="space-y-3 md:space-y-4 text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed">
                <p>
                  <span className="text-blue-600 font-semibold">Founded in 2020,</span> SOLESTYLE began with a simple idea: 
                  make premium footwear accessible to everyone. What started as a small online store has grown into 
                  a trusted destination for shoe lovers worldwide.
                </p>
                
                <p>
                  We partner with leading brands and emerging designers to bring you the latest trends in footwear. 
                  Our curated collection features everything from athletic performance shoes to casual everyday styles.
                </p>

                <p className="italic border-l-4 border-blue-600 pl-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-r-lg text-xs md:text-sm">
                  "Quality isn't just a promise, it's our foundation. Every pair tells a story of dedication, craftsmanship, and passion."
                </p>
              </div>

              {/* Stats - Compact */}
              <div className="grid grid-cols-3 gap-2 md:gap-4 mt-4 md:mt-6">
                <div>
                  <p className="text-xl md:text-2xl font-bold text-blue-600">2020</p>
                  <p className="text-xs md:text-sm text-gray-500">Founded</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-bold text-blue-600">10K+</p>
                  <p className="text-xs md:text-sm text-gray-500">Customers</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-bold text-blue-600">50+</p>
                  <p className="text-xs md:text-sm text-gray-500">Brands</p>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Image - Exactly Text ke barabar height */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="h-full flex items-center"
            >
              <div className="relative w-full rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={pic}
                  alt="Our Store"
                  className="w-full h-full object-cover"
                  style={{ maxHeight: '500px', minHeight: '400px' }}
                />
                
                {/* Decorative Elements */}
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm dark:bg-gray-800/90 px-3 py-1.5 rounded-lg shadow-lg">
                  <div className="flex items-center space-x-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-xs">★</span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-gray-900 dark:text-white">4.9</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-8 md:mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-4 md:p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md"
              >
                <div className="inline-block p-3 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full mb-3">
                  {feature.icon}
                </div>
                <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">
            Meet Our Team
          </h2>
          <p className="text-sm md:text-base text-center text-gray-600 dark:text-gray-300 mb-8 md:mb-12 max-w-2xl mx-auto">
            Passionate experts dedicated to bringing you the best shopping experience
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map((_, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 mx-auto rounded-full overflow-hidden mb-3 md:mb-4">
                  <img
                    src={`https://images.unsplash.com/photo-${
                      index === 0 ? '1500648767791-00dcc994a43e' :
                      index === 1 ? '1494790108377-be9c29b29330' :
                      '1472099645785-5658abf4ff4e'
                    }?w=400`}
                    alt="Team member"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {index === 0 ? 'John Smith' : index === 1 ? 'Sarah Johnson' : 'Mike Wilson'}
                </h3>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300">
                  {index === 0 ? 'Founder & CEO' : index === 1 ? 'Head of Design' : 'Customer Experience'}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default About