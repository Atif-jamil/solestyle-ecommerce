import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineShoppingBag, HiMinus, HiPlus, HiCheckCircle } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, getItemQuantity } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  
  const product = products.find(p => p.id === parseInt(id))
  const itemInCartQuantity = getItemQuantity(product?.id)

  if (!product) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900"
      >
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Product not found
          </h2>
          <button
            onClick={() => navigate('/shop')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Shop
          </button>
        </div>
      </motion.div>
    )
  }

  // Generate multiple images (in production, you'd have multiple images per product)
  const images = [
    product.image,
    `https://source.unsplash.com/600x600/?${product.category}-shoes&1`,
    `https://source.unsplash.com/600x600/?${product.category}-shoes&2`,
  ]

  const handleQuantityChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta))
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setShowSuccess(true)
    
    // Hide success message after 2 seconds
    setTimeout(() => {
      setShowSuccess(false)
    }, 2000)
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/checkout')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-20 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-600 hover:text-blue-700 font-medium transition-colors flex items-center"
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-4 shadow-lg"
            >
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
            
            <div className="grid grid-cols-3 gap-4">
              {images.map((img, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index 
                      ? 'border-blue-600 shadow-lg' 
                      : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`${product.name} ${index + 1}`} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = product.image
                    }}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Category and Stock Status */}
            <div className="flex items-center justify-between">
              <span className="inline-block px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                {product.category}
              </span>
              <span className="text-green-600 font-medium flex items-center">
                <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                In Stock
              </span>
            </div>

            {/* Product Name and Rating */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-xl ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-gray-600 dark:text-gray-300">
                  ({product.rating} / 5)
                </span>
                {itemInCartQuantity > 0 && (
                  <span className="text-blue-600 font-medium">
                    {itemInCartQuantity} in cart
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed border-l-4 border-blue-600 pl-4 italic">
              {product.description || "Experience ultimate comfort and style with our premium quality shoes. Perfect for everyday wear and special occasions."}
            </p>

            {/* Price */}
            <div className="flex items-baseline space-x-4">
              <span className="text-4xl font-bold text-blue-600">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-lg text-gray-400 line-through">
                ${(product.price * 1.2).toFixed(2)}
              </span>
              <span className="text-green-600 font-medium">
                20% OFF
              </span>
            </div>

            {/* Success Message */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2 text-green-600 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-lg"
                >
                  <HiCheckCircle className="w-5 h-5" />
                  <span>{quantity} {quantity === 1 ? 'pair' : 'pairs'} added to cart!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <span className="text-lg font-medium text-gray-700 dark:text-gray-200">
                Quantity:
              </span>
              <div className="flex items-center border-2 rounded-lg dark:border-gray-600">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className={`p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors rounded-l-lg ${
                    quantity <= 1 ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <HiMinus className="w-5 h-5" />
                </motion.button>
                <span className="w-14 text-center font-semibold text-lg">{quantity}</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleQuantityChange(1)}
                  className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors rounded-r-lg"
                >
                  <HiPlus className="w-5 h-5" />
                </motion.button>
              </div>
              <span className="text-gray-500 text-sm">
                Max: 10 per order
              </span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <HiOutlineShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBuyNow}
                className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
              >
                <span>Buy Now</span>
              </motion.button>
            </div>

            {/* Total Price */}
            <div className="text-right text-xl font-semibold text-gray-900 dark:text-white border-t dark:border-gray-700 pt-4">
              Total: <span className="text-2xl text-blue-600">${(product.price * quantity).toFixed(2)}</span>
            </div>

            {/* Additional Info */}
            <div className="border-t dark:border-gray-700 pt-6 mt-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Product Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-gray-600 dark:text-gray-300">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>30-Day Returns</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>1 Year Warranty</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>100% Authentic</span>
                </div>
              </div>
            </div>

            {/* Size Guide (if applicable) */}
            <div className="border-t dark:border-gray-700 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Size Guide
              </h3>
              <div className="flex flex-wrap gap-2">
                {['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'].map((size) => (
                  <button
                    key={size}
                    className="px-4 py-2 border rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductDetails