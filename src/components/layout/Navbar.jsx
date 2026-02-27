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

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-card-bg/95 backdrop-blur-md border-b border-neon-blue-500/30 shadow-[0_0_20px_rgba(0,102,255,0.3)]' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo with neon effect */}
            <Link 
              to="/" 
              className="text-2xl md:text-3xl font-bold group relative"
            >
              <span className="text-white">SOLE</span>
              <span className="neon-text relative">
                STYLE
                <span className="absolute -inset-1 bg-neon-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group overflow-hidden ${
                      isActive 
                        ? 'text-neon-blue-500' 
                        : 'text-gray-300 hover:text-neon-blue-500'
                    }`
                  }
                >
                  {/* Background effect */}
                  <span className="absolute inset-0 bg-neon-blue-500/0 group-hover:bg-neon-blue-500/10 transition-all duration-300"></span>
                  
                  {/* Glow effect on active */}
                  {({ isActive }) => isActive && (
                    <motion.span
                      layoutId="navbar-active"
                      className="absolute inset-0 border border-neon-blue-500 rounded-lg shadow-[0_0_10px_rgba(0,102,255,0.5)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  <span className="relative z-10">{link.name}</span>
                </NavLink>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Cart Icon with Badge */}
              <Link 
                to="/cart" 
                className="relative p-2 md:p-3 group"
              >
                <HiOutlineShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-gray-300 group-hover:text-neon-blue-500 transition-all duration-300 group-hover:scale-110" />
                
                {/* Cart badge */}
                {totalItems > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 md:-top-2 md:-right-2"
                  >
                    <span className="relative flex h-5 w-5 md:h-6 md:w-6">
                      <span className="animate-ping absolute inset-0 rounded-full bg-neon-blue-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-5 w-5 md:h-6 md:w-6 bg-neon-blue-500 text-white text-xs md:text-sm font-bold items-center justify-center neon-glow">
                        {totalItems}
                      </span>
                    </span>
                  </motion.div>
                )}
              </Link>

              {/* Sign In Button - Desktop */}
              <Link
                to="/login"
                className="hidden md:inline-flex relative group px-6 py-2.5 overflow-hidden rounded-lg bg-neon-blue-500 text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,102,255,0.7)]"
              >
                <span className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                <span className="relative">Sign In</span>
              </Link>

              {/* Register Link - Optional */}
              <Link
                to="/register"
                className="hidden lg:inline-block text-sm text-gray-300 hover:text-neon-blue-500 transition-colors duration-300"
              >
                Register
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden relative p-2 rounded-lg group"
                aria-label="Toggle menu"
              >
                <div className="absolute inset-0 bg-neon-blue-500/0 group-hover:bg-neon-blue-500/10 rounded-lg transition-all duration-300"></div>
                {isOpen ? (
                  <HiX className="w-6 h-6 text-gray-300 group-hover:text-neon-blue-500 transition-colors duration-300 relative z-10" />
                ) : (
                  <HiMenu className="w-6 h-6 text-gray-300 group-hover:text-neon-blue-500 transition-colors duration-300 relative z-10" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-neon-blue-500/30 bg-card-bg/95 backdrop-blur-md"
            >
              <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
                {/* Mobile Navigation Links */}
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block relative px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 overflow-hidden group ${
                        isActive
                          ? 'text-neon-blue-500 bg-neon-blue-500/10'
                          : 'text-gray-300 hover:text-neon-blue-500 hover:bg-card-hover'
                      }`
                    }
                  >
                    <span className="absolute inset-0 bg-neon-blue-500/0 group-hover:bg-neon-blue-500/5 transition-all duration-300"></span>
                    <span className="relative z-10 flex items-center">
                      {link.name}
                      {({ isActive }) => isActive && (
                        <motion.span
                          layoutId="mobile-active-indicator"
                          className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-blue-500 neon-glow"
                        />
                      )}
                    </span>
                  </NavLink>
                ))}

                {/* Mobile Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-neon-blue-500/50 to-transparent my-2"></div>

                {/* Mobile Auth Links */}
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block relative px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-neon-blue-500 hover:bg-card-hover transition-all duration-300 group"
                >
                  <span className="absolute inset-0 bg-neon-blue-500/0 group-hover:bg-neon-blue-500/5 transition-all duration-300"></span>
                  <span className="relative z-10">Sign In</span>
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block relative px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-neon-blue-500 hover:bg-card-hover transition-all duration-300 group"
                >
                  <span className="absolute inset-0 bg-neon-blue-500/0 group-hover:bg-neon-blue-500/5 transition-all duration-300"></span>
                  <span className="relative z-10">Create Account</span>
                </Link>

                {/* Mobile Extra Info */}
                <div className="px-4 py-3 mt-2">
                  <p className="text-xs text-gray-500">
                    ✦ Premium Footwear Collection
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className="h-16 md:h-20"></div>
    </>
  )
}

export default Navbar