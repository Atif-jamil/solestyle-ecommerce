import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { HiOutlineChat, HiX } from 'react-icons/hi'

const WhatsAppIcon = () => {
  const [showPopup, setShowPopup] = useState(false)
  const [showButton, setShowButton] = useState(true)

  // Scroll pe button hide/show
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowButton(true)
      } else {
        setShowButton(true)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const phoneNumber = "923001234567" // Apna WhatsApp number yahan lagayein
  const message = "Hi! I need help with SOLESTYLE"

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank')
    setShowPopup(false)
  }

  return (
    <>
      {/* WhatsApp Button */}
      <AnimatePresence>
        {showButton && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            {/* Popup Message */}
            <AnimatePresence>
              {showPopup && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  className="absolute bottom-20 right-0 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 mb-2"
                >
                  <button
                    onClick={() => setShowPopup(false)}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                  >
                    <HiX className="w-4 h-4" />
                  </button>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Chat with Us!
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    Have questions? We're here to help!
                  </p>
                  <button
                    onClick={handleWhatsAppClick}
                    className="w-full bg-green-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors flex items-center justify-center space-x-2"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Start Chat</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowPopup(!showPopup)}
              className="relative group"
            >
              {/* Ripple Effect */}
              <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></span>
              
              {/* Button */}
              <div className="relative bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors flex items-center justify-center">
                <FaWhatsapp className="w-8 h-8" />
              </div>
              
              {/* Tooltip */}
              <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Chat with us
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default WhatsAppIcon