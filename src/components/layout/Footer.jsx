import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaApple,
  FaGooglePay
} from 'react-icons/fa'
import { HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Careers', path: '/careers' },
      { name: 'Blog', path: '/blog' },
      { name: 'Press', path: '/press' },
    ],
    support: [
      { name: 'Contact Us', path: '/contact' },
      { name: 'FAQ', path: '/faq' },
      { name: 'Shipping', path: '/shipping' },
      { name: 'Returns', path: '/returns' },
    ],
    categories: [
      { name: 'Summer Collection', path: '/shop?category=Summer' },
      { name: 'Winter Collection', path: '/shop?category=Winter' },
      { name: 'Running Shoes', path: '/shop?category=Running' },
      { name: 'Sports Shoes', path: '/shop?category=Sport' },
      { name: 'Casual Shoes', path: '/shop?category=Casual' },
      { name: 'Formal Shoes', path: '/shop?category=Formal' },
    ],
    legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
    ],
  }

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook', color: 'hover:text-[#1877f2]' },
    { icon: FaTwitter, href: '#', label: 'Twitter', color: 'hover:text-[#1da1f2]' },
    { icon: FaInstagram, href: '#', label: 'Instagram', color: 'hover:text-[#e4405f]' },
    { icon: FaYoutube, href: '#', label: 'YouTube', color: 'hover:text-[#ff0000]' },
  ]

  const paymentIcons = [
    { icon: FaCcVisa, name: 'Visa' },
    { icon: FaCcMastercard, name: 'Mastercard' },
    { icon: FaCcPaypal, name: 'PayPal' },
    { icon: FaApple, name: 'Apple Pay' },
    { icon: FaGooglePay, name: 'Google Pay' },
  ]

  return (
    <footer className="bg-card-bg text-white relative overflow-hidden min-h-[500px]">
      {/* ===== BACKGROUND IMAGE SECTION - YAHAN CHANGE KIA HAI ===== */}
      {/* Purani overlays hata kar naye light overlays lagaye hain */}
      <div className="absolute inset-0 z-0">
        {/* Main Image */}
        <img
          src="https://images.pexels.com/photos/291762/pexels-photo-291762.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Man shopping with bag"
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.target.src = "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          }}
        />
        
        {/* 🔥 YAHAN SE PURANI 4 LINES HATAI HAIN (gradient overlays) */}
        {/* ✅ NAYI 3 LINES LAGAI HAIN - Very Light Overlays for better text readability */}
        
        {/* 1. Top to bottom gradient - 80% dark */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80"></div>
        
        {/* 2. Left to right gradient - 70% dark */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        
        {/* 3. Solid overlay - 60% dark */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Pattern overlay bhi hata diya hai */}
        {/* 🔥 PATTERN OVERLAY HATAYA HAI (line #100-103) */}
      </div>

      {/* Background Glow Effect - YEH WAHI HAIN (no change) */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content - YEH SAB WAHI HAIN (no change) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative z-20">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                <span className="text-white">SOLE</span>
                <span className="text-blue-500">STYLE</span>
              </h2>
            </Link>
            
            <p className="text-white/90 mb-6 leading-relaxed">
              Your premier destination for the latest and greatest in footwear. 
              We bring you the best collection of premium shoes from top brands.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-white/90 hover:text-blue-500 transition-colors">
                <HiLocationMarker className="w-5 h-5" />
                <span>123 Fashion Street, New York, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3 text-white/90 hover:text-blue-500 transition-colors">
                <HiPhone className="w-5 h-5" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-white/90 hover:text-blue-500 transition-colors">
                <HiMail className="w-5 h-5" />
                <span>support@solestyle.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="text-white/90 hover:text-blue-500 transition-all duration-300"
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-white/90 hover:text-blue-500 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-white/90 hover:text-blue-500 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Categories</h3>
            <ul className="space-y-2">
              {footerLinks.categories.slice(0, 4).map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-white/90 hover:text-blue-500 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section - Background thoda light kiya */}
        <div className="mt-12 p-6 bg-black/40 backdrop-blur-md rounded-xl border border-blue-500/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-white/80">
                Get 10% off your first order and exclusive offers!
              </p>
            </div>
            <form className="flex w-full md:w-auto">
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-grow px-4 py-3 rounded-lg bg-white/10 border border-blue-500/30 text-white placeholder-white/60 focus:outline-none focus:border-blue-500 transition-colors min-w-[250px]"
                />
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar - Border aur text colors light kiye */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-sm">
              © {currentYear} SOLESTYLE. Create by Atif.
            </p>

            <div className="flex items-center space-x-4">
              <span className="text-white/80 text-sm">We Accept:</span>
              <div className="flex items-center space-x-2">
                {paymentIcons.map((payment, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    className="text-white/80 hover:text-blue-500 transition-colors"
                    title={payment.name}
                  >
                    <payment.icon className="w-8 h-8" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex space-x-4">
              {footerLinks.legal.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-xs text-white/60 hover:text-blue-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer