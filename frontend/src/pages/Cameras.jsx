import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Star, ShoppingCart, Eye, ChevronLeft, ChevronRight, Heart, Zap, Loader, Shield, Video, Wifi, Moon } from 'lucide-react'
import { cameraAPI } from '../services/api'

const Cameras = () => {
  const [cameras, setCameras] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [categories, setCategories] = useState([])
  const [currentImageIndexes, setCurrentImageIndexes] = useState({})

  // Load cameras from REAL API
  useEffect(() => {
    loadCameras()
  }, [currentPage, searchTerm, selectedCategory])

  const loadCameras = async () => {
    try {
      setLoading(true)
      setError('')
      
      const params = {
        page: currentPage,
        limit: 8,
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(searchTerm && { search: searchTerm })
      }

      console.log('📡 Fetching cameras with params:', params)
      const response = await cameraAPI.getAll(params)
      console.log('✅ Full API Response:', response)
      
      // ✅ FIXED: Handle different backend response formats
      let camerasData = []
      if (response.data && response.data.success) {
        camerasData = response.data.data || []
        setTotalPages(Math.ceil((response.data.count || response.data.data?.length || 0) / 8))
        setTotalItems(response.data.count || response.data.data?.length || 0)
      } else if (response.data && Array.isArray(response.data)) {
        camerasData = response.data || []
        setTotalPages(1)
        setTotalItems(response.data.length || 0)
      } else {
        camerasData = response.data || []
        setTotalPages(response.pagination?.totalPages || 1)
        setTotalItems(response.pagination?.totalItems || 0)
      }
      
      setCameras(camerasData)
      
      // Extract categories from cameras data
      const uniqueCategories = [...new Set(camerasData.map(camera => camera.category))].filter(Boolean)
      setCategories(uniqueCategories)

      // Initialize image indexes for each camera
      const indexes = {}
      camerasData.forEach(camera => {
        indexes[camera._id] = 0
      })
      setCurrentImageIndexes(indexes)
      
    } catch (err) {
      console.error('❌ Error loading cameras:', err)
      setError(
        err.response?.data?.message || 
        err.message || 
        'Failed to load cameras. Please check if backend server is running on http://localhost:5000'
      )
      setCameras([])
      setCategories([])
    } finally {
      setLoading(false)
    }
  }

  // Auto-rotate images for each camera
  useEffect(() => {
    if (cameras.length === 0) return

    const interval = setInterval(() => {
      setCurrentImageIndexes(prevIndexes => {
        const newIndexes = { ...prevIndexes }
        cameras.forEach(camera => {
          if (camera.images && camera.images.length > 1) {
            newIndexes[camera._id] = (newIndexes[camera._id] + 1) % camera.images.length
          }
        })
        return newIndexes
      })
    }, 3000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [cameras])

  // Handle manual image navigation
  const nextImage = (cameraId, totalImages, e) => {
    e.stopPropagation()
    setCurrentImageIndexes(prev => ({
      ...prev,
      [cameraId]: (prev[cameraId] + 1) % totalImages
    }))
  }

  const prevImage = (cameraId, totalImages, e) => {
    e.stopPropagation()
    setCurrentImageIndexes(prev => ({
      ...prev,
      [cameraId]: (prev[cameraId] - 1 + totalImages) % totalImages
    }))
  }

  // Generate category options
  const categoryOptions = [
    { id: 'all', name: 'All Cameras', count: totalItems },
    ...categories.map(cat => ({
      id: cat,
      name: `${cat} Cameras`,
      count: cameras.filter(c => c.category === cat).length
    }))
  ]

  // Handle search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== '') {
        setCurrentPage(1)
        loadCameras()
      }
    }, 500)
    
    return () => clearTimeout(timer)
  }, [searchTerm])

  // Reset filters
  const handleResetFilters = () => {
    setSearchTerm('')
    setSelectedCategory('all')
    setCurrentPage(1)
  }

  // Get feature icon
  const getFeatureIcon = (feature) => {
    const featureLower = feature.toLowerCase()
    if (featureLower.includes('night') || featureLower.includes('vision')) return <Moon className="h-3 w-3" />
    if (featureLower.includes('wifi') || featureLower.includes('wireless')) return <Wifi className="h-3 w-3" />
    if (featureLower.includes('waterproof') || featureLower.includes('weather')) return <Shield className="h-3 w-3" />
    if (featureLower.includes('motion') || featureLower.includes('detection')) return <Video className="h-3 w-3" />
    return <Zap className="h-3 w-3" />
  }

  if (loading && cameras.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <Loader className="h-16 w-16 animate-spin text-blue-600 mx-auto mb-4" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 blur-lg opacity-20 animate-pulse"></div>
          </div>
          <p className="text-gray-700 text-lg font-semibold mb-2">Loading Security Cameras</p>
          <p className="text-gray-500 text-sm">Fetching latest inventory from database</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl text-sm font-bold mb-6 shadow-lg">
            <Shield className="h-5 w-5 mr-2" />
            PROFESSIONAL SECURITY SOLUTIONS
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">
            Advanced <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Security</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our premium collection of high-tech security cameras with real-time monitoring, 
            crystal clear resolution, and smart features for complete peace of mind.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12 border border-gray-200">
            <div className="flex items-start">
              <div className="bg-red-100 p-3 rounded-2xl">
                <Zap className="h-8 w-8 text-red-600" />
              </div>
              <div className="ml-6 flex-1">
                <h3 className="text-2xl font-bold text-red-800 mb-2">Connection Issue</h3>
                <p className="text-red-600 text-lg mb-4">{error}</p>
                <div className="flex gap-3">
                  <button 
                    onClick={loadCameras}
                    className="bg-red-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
                  >
                    🔄 Retry Connection
                  </button>
                  <button 
                    onClick={handleResetFilters}
                    className="bg-gray-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
                  >
                    🗑️ Clear Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Search and Filter */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-16 border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
              <input
                type="text"
                placeholder="Search cameras, features, resolution..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-6 py-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg bg-gray-50/50"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value)
                  setCurrentPage(1)
                }}
                className="w-full pl-16 pr-6 py-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 appearance-none bg-gray-50/50 transition-all duration-300 text-lg"
              >
                {categoryOptions.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-center lg:justify-end">
              <span className="text-gray-700 font-bold text-lg bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 rounded-2xl border-2 border-blue-100 shadow-inner">
                📷 {totalItems} Cameras Available
              </span>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && cameras.length > 0 && (
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-2xl shadow-lg border border-blue-200">
              <Loader className="h-5 w-5 animate-spin text-blue-600" />
              <span className="text-blue-700 font-semibold">Updating camera collection...</span>
            </div>
          </div>
        )}

        {/* Enhanced Cameras Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {cameras.map(camera => {
            const currentImageIndex = currentImageIndexes[camera._id] || 0
            const currentImage = camera.images && camera.images[currentImageIndex] 
              ? camera.images[currentImageIndex] 
              : "/api/placeholder/400/300"

            return (
              <div 
                key={camera._id}
                className="group relative bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 hover:-translate-y-4 overflow-hidden border border-gray-200 flex flex-col"
              >
                {/* Enhanced Image Section */}
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex-1 min-h-[320px]">
                  {/* Main Image */}
                  <img
                    src={currentImage}
                    alt={camera.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    onError={(e) => {
                      e.target.src = "/api/placeholder/400/300"
                    }}
                  />
                  
                  {/* Image Navigation Arrows */}
                  {camera.images && camera.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => prevImage(camera._id, camera.images.length, e)}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm text-gray-900 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 hover:bg-white shadow-lg"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        onClick={(e) => nextImage(camera._id, camera.images.length, e)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm text-gray-900 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 hover:bg-white shadow-lg"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  {/* Image Dots Indicator */}
                  {camera.images && camera.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {camera.images.map((_, index) => (
                        <div
                          key={index}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentImageIndex 
                              ? 'bg-white scale-125' 
                              : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                  
                  {/* Enhanced Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {camera.badge && (
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-2xl">
                        {camera.badge}
                      </div>
                    )}
                    {camera.inStock === false && (
                      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-2xl">
                        Out of Stock
                      </div>
                    )}
                  </div>

                  {camera.isFeatured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-2xl">
                      ⭐ FEATURED
                    </div>
                  )}

                  {/* Wishlist Button */}
                  <button className="absolute top-20 right-4 bg-white/90 backdrop-blur-sm text-gray-900 p-3 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 hover:text-red-500 shadow-lg">
                    <Heart className="h-5 w-5" />
                  </button>

                  {/* Enhanced Hover Overlay Actions */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center space-x-4">
                    <button className="bg-white text-gray-900 p-5 rounded-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 shadow-2xl">
                      <Eye className="h-7 w-7" />
                    </button>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-5 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-2xl">
                      <ShoppingCart className="h-7 w-7" />
                    </button>
                  </div>

                  {/* Enhanced Category Tag */}
                  <div className="absolute bottom-4 left-4 bg-black/80 text-white px-4 py-2 rounded-2xl text-sm font-bold backdrop-blur-sm border border-white/20">
                    {camera.category || 'Security'}
                  </div>
                </div>

                {/* Enhanced Content Section - Dynamic Height */}
<div className="p-6 space-y-4 bg-gradient-to-b from-white to-gray-50">
  {/* Camera Name */}
  <h3 className="font-black text-gray-900 text-xl leading-tight group-hover:text-blue-600 transition-colors duration-300 min-h-[3rem] flex items-center">
    {camera.name || 'Professional Security Camera'}
  </h3>

  {/* Enhanced Rating */}
  <div className="flex items-center space-x-3">
    <div className="flex items-center bg-yellow-50 px-3 py-2 rounded-2xl border border-yellow-200">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < Math.floor(camera.rating || 4)
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      <span className="text-sm font-black text-gray-900 ml-2">{camera.rating || 4.5}</span>
    </div>
    <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
      ({camera.reviews || 124} reviews)
    </span>
  </div>

  {/* Enhanced Features with Icons */}
  <div className="flex flex-wrap gap-2">
    {(camera.features || ['HD Resolution', 'Night Vision', 'Weather Proof']).slice(0, 3).map((feature, index) => (
      <span 
        key={index}
        className="inline-flex items-center px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-xl border border-blue-200"
      >
        {getFeatureIcon(feature)}
        <span className="ml-1.5">{feature}</span>
      </span>
    ))}
  </div>

  {/* Enhanced Price */}
  <div className="space-y-2">
    <div className="flex items-baseline space-x-3 flex-wrap">
      <span className="text-2xl font-black text-gray-900">
        ₹{((camera.price || 0)).toLocaleString()}
      </span>
      {camera.originalPrice > camera.price && (
        <span className="text-sm text-gray-500 line-through font-semibold">
          ₹{((camera.originalPrice || 0)).toLocaleString()}
        </span>
      )}
    </div>
    {camera.originalPrice > camera.price && (
      <span className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-black">
        💰 Save ₹{(((camera.originalPrice || 0) - (camera.price || 0))).toLocaleString()}
      </span>
    )}
  </div>

  {/* Enhanced CTA Button - Always Visible */}
  <Link
    to={`/cameras/${camera._id}`}
    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-black py-4 px-4 rounded-2xl transition-all duration-300 transform hover:scale-105 text-center block text-sm shadow-lg hover:shadow-2xl mt-4"
  >
    🚀 VIEW DETAILS
  </Link>
</div>
              </div>
            )
          })}
        </div>

        {/* Enhanced Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-4 rounded-2xl border-2 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 bg-white shadow-lg"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-14 h-14 rounded-2xl font-black text-lg transition-all duration-300 hover:scale-110 shadow-lg ${
                  currentPage === index + 1
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white scale-110 shadow-2xl'
                    : 'border-2 border-gray-300 hover:bg-gray-50 text-gray-700 bg-white'
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-4 rounded-2xl border-2 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 bg-white shadow-lg"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}

        {/* Enhanced Empty State */}
        {cameras.length === 0 && !loading && !error && (
          <div className="text-center py-24 bg-white rounded-3xl shadow-2xl border border-gray-200">
            <div className="text-9xl mb-8">🔍</div>
            <h3 className="text-4xl font-black text-gray-900 mb-6">No Cameras Found</h3>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              We couldn't find any cameras matching your criteria. Try adjusting your search terms 
              or browse our complete collection.
            </p>
            <button 
              onClick={handleResetFilters}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-black py-5 px-12 rounded-2xl transition-all duration-500 transform hover:scale-105 text-lg shadow-2xl hover:shadow-3xl"
            >
              🔄 Show All Cameras
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cameras