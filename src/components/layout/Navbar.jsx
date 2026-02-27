import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineShoppingBag, HiMenu, HiX } from 'react-icons/hi'
import { useCart } from '../../context/CartContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { totalItems } = useCart()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const navLinks = [
    { path: '/', name: 'Home' },
    { path: '/shop', name: 'Shop' },
    { path: '/about', name: 'About' },
  ]

  // Star positions for bokeh effect
  const stars = [
    { top: '10%', left: '20%', delay: 0 },
    { top: '30%', right: '30%', delay: 0.2 },
    { bottom: '20%', left: '40%', delay: 0.4 },
    { top: '60%', right: '20%', delay: 0.6 },
    { bottom: '40%', right: '60%', delay: 0.8 },
    { top: '80%', left: '70%', delay: 1 },
  ]

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        {/* Glassmorphism background */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo with glass effect */}
            <Link 
              to="/" 
              className="text-2xl md:text-3xl font-bold group relative"
            >
              <span className="text-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">SOLE</span>
              <span className="text-white relative">
                STYLE
                <span className="absolute -inset-1 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              </span>
            </Link>

            {/* Desktop Navigation with Glass Effect and Bokeh Stars */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300 group overflow-hidden ${
                      isActive 
                        ? 'text-white bg-white/20 backdrop-blur-md' 
                        : 'text-white/80 hover:text-white'
                    }`
                  }
                >
                  {/* Glassmorphism background */}
                  <span className="absolute inset-0 bg-white/5 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  
                  {/* Bokeh/Star effects on hover */}
                  {stars.map((star, index) => (
                    <motion.span
                      key={index}
                      className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100"
                      style={{
                        top: star.top,
                        left: star.left,
                        right: star.right,
                        bottom: star.bottom,
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{
                        scale: [0, 1.5, 1],
                        opacity: [0, 1, 0.8],
                        boxShadow: [
                          '0 0 0px rgba(255,255,255,0)',
                          '0 0 10px rgba(255,255,255,0.8)',
                          '0 0 5px rgba(255,255,255,0.5)'
                        ]
                      }}
                      transition={{
                        duration: 1,
                        delay: star.delay,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    />
                  ))}
                  
                  {/* Additional floating particles */}
                  <motion.span
                    className="absolute w-0.5 h-0.5 bg-blue-300 rounded-full opacity-0 group-hover:opacity-100"
                    style={{ top: '15%', right: '25%' }}
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      delay: 0.3,
                      repeat: Infinity,
                    }}
                  />
                  
                  <motion.span
                    className="absolute w-0.5 h-0.5 bg-purple-300 rounded-full opacity-0 group-hover:opacity-100"
                    style={{ bottom: '20%', left: '30%' }}
                    animate={{
                      y: [0, 10, 0],
                      opacity: [0, 0.8, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      delay: 0.6,
                      repeat: Infinity,
                    }}
                  />
                  
                  {/* Shimmer effect */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100">
                    <span className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer"></span>
                  </span>
                  
                  {/* Border glow on hover */}
                  <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="absolute inset-0 rounded-xl border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.3)]"></span>
                  </span>
                  
                  {/* Active indicator */}
                  {({ isActive }) => isActive && (
                    <motion.span
                      layoutId="navbar-active"
                      className="absolute inset-0 border border-white/50 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.3)] bg-white/10 backdrop-blur-sm"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  <span className="relative z-10">{link.name}</span>
                </NavLink>
              ))}
            </div>

            {/* Right Section with Glass Effect */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Cart Icon with Glass Effect */}
              <Link 
                to="/cart" 
                className="relative p-2 md:p-3 group"
              >
                <div className="absolute inset-0 bg-white/5 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <HiOutlineShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-white/80 group-hover:text-white transition-all duration-300 group-hover:scale-110 relative z-10" />
                
                {/* Bokeh effect for cart icon */}
                <motion.span
                  className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    scale: [0, 1.5, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                
                {/* Cart badge */}
                {totalItems > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 md:-top-2 md:-right-2"
                  >
                    <span className="relative flex h-5 w-5 md:h-6 md:w-6">
                      <span className="animate-ping absolute inset-0 rounded-full bg-white opacity-50"></span>
                      <span className="relative inline-flex rounded-full h-5 w-5 md:h-6 md:w-6 bg-white/90 backdrop-blur-sm text-gray-900 text-xs md:text-sm font-bold items-center justify-center">
                        {totalItems}
                      </span>
                    </span>
                  </motion.div>
                )}
              </Link>

              {/* Sign In Button with Glass Effect */}
              <Link
                to="/login"
                className="hidden md:inline-flex relative group px-6 py-2.5 overflow-hidden rounded-xl bg-white/10 backdrop-blur-md text-white font-medium transition-all duration-300 hover:bg-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                {/* Bokeh effects for sign in button */}
                <motion.span
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{ top: '20%', left: '10%' }}
                  animate={{
                    scale: [0, 2, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: 0.5
                  }}
                />
                <motion.span
                  className="absolute w-1.5 h-1.5 bg-blue-300 rounded-full"
                  style={{ bottom: '30%', right: '15%' }}
                  animate={{
                    scale: [0, 1.5, 0],
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: 1
                  }}
                />
                <span className="relative">Sign In</span>
              </Link>

              {/* Register Link with Glass Effect */}
              <Link
                to="/register"
                className="hidden lg:inline-block text-sm text-white/70 hover:text-white transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-white/5 backdrop-blur-sm"
              >
                Register
              </Link>

              {/* Mobile Menu Button with Glass Effect */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden relative p-2 rounded-lg group"
                aria-label="Toggle menu"
              >
                <div className="absolute inset-0 bg-white/5 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {isOpen ? (
                  <HiX className="w-6 h-6 text-white group-hover:text-white transition-colors duration-300 relative z-10" />
                ) : (
                  <HiMenu className="w-6 h-6 text-white group-hover:text-white transition-colors duration-300 relative z-10" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown with Glass Effect */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
                {/* Mobile Navigation Links with Bokeh */}
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block relative px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 overflow-hidden group ${
                        isActive
                          ? 'text-white bg-white/20 backdrop-blur-md'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`
                    }
                  >
                    {/* Bokeh effects for mobile */}
                    <motion.span
                      className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100"
                      style={{ top: '20%', left: '10%' }}
                      animate={{
                        scale: [0, 2, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                    
                    <span className="relative z-10 flex items-center">
                      {link.name}
                      {({ isActive }) => isActive && (
                        <motion.span
                          layoutId="mobile-active-indicator"
                          className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
                        />
                      )}
                    </span>
                  </NavLink>
                ))}

                {/* Mobile Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent my-2"></div>

                {/* Mobile Auth Links */}
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block relative px-4 py-3 rounded-xl text-base font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300 group"
                >
                  <span className="relative z-10">Sign In</span>
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block relative px-4 py-3 rounded-xl text-base font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300 group"
                >
                  <span className="relative z-10">Create Account</span>
                </Link>

                {/* Mobile Extra Info */}
                <div className="px-4 py-3 mt-2">
                  <p className="text-xs text-white/50">
                    ✦ Premium Footwear Collection
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Spacer */}
      <div className="h-16 md:h-20"></div>

      {/* Add shimmer animation to tailwind config or here */}
      <style jsx>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </>
  )
}

export default Navbar