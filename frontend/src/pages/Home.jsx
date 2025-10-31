import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Play, Pause, Shield, Wifi, Video, Clock, CheckCircle, ArrowRight, Sparkles, Zap, Eye, Camera } from 'lucide-react'
import { Star, ShoppingCart } from 'lucide-react'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  // Mouse move effect for hero section
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const { left, top, width, height } = heroRef.current.getBoundingClientRect()
        const x = ((e.clientX - left) / width - 0.5) * 20
        const y = ((e.clientY - top) / height - 0.5) * 20
        setMousePosition({ x, y })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Enhanced Camera Slides with better images
  const cameraSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200&h=700&fit=crop",
      title: "4K Ultra HD Surveillance System",
      description: "Crystal clear 4K resolution with advanced Starlight night vision technology",
      features: ["4K Ultra HD", "Color Night Vision", "Weatherproof IP67", "AI Detection"],
      badge: "BEST SELLER",
      gradient: "from-blue-600/20 to-purple-600/20"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd61b?w=1200&h=700&fit=crop",
      title: "Wireless Smart Security Cameras",
      description: "Easy installation with mobile app control and cloud storage capabilities",
      features: ["Wireless Setup", "Mobile App", "Cloud Storage", "5G Ready"],
      badge: "SMART HOME",
      gradient: "from-green-600/20 to-cyan-600/20"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1558002038-1055897e63b6?w=1200&h=700&fit=crop",
      title: "360° PTZ Professional Cameras",
      description: "Pan-Tilt-Zoom with auto tracking and remote monitoring capabilities",
      features: ["360° Coverage", "Auto Tracking", "Remote Access", "30x Zoom"],
      badge: "PROFESSIONAL",
      gradient: "from-orange-600/20 to-red-600/20"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1558089687-b23f9c241bcb?w=1200&h=700&fit=crop",
      title: "AI Powered Security Solutions",
      description: "Smart detection with artificial intelligence and face recognition technology",
      features: ["AI Detection", "Face Recognition", "Smart Alerts", "Behavior Analysis"],
      badge: "AI TECHNOLOGY",
      gradient: "from-purple-600/20 to-pink-600/20"
    }
  ]

  // Featured Cameras for Homepage
  const featuredCameras = [
    {
      id: 1,
      name: "4K Dome Camera Pro",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=300&fit=crop",
      price: 12499,
      originalPrice: 14999,
      features: ["4K Resolution", "Night Vision", "Weatherproof"],
      rating: 4.8,
      category: "Dome"
    },
    {
      id: 2,
      name: "Wireless Bullet Camera",
      image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd61b?w=400&h=300&fit=crop",
      price: 8999,
      originalPrice: 10999,
      features: ["Wireless", "1080p", "Motion Detection"],
      rating: 4.6,
      category: "Bullet"
    },
    {
      id: 3,
      name: "PTZ Outdoor Camera",
      image: "https://images.unsplash.com/photo-1558002038-1055897e63b6?w=400&h=300&fit=crop",
      price: 18999,
      originalPrice: 21999,
      features: ["360° View", "Auto Tracking", "30x Zoom"],
      rating: 4.9,
      category: "PTZ"
    },
    {
      id: 4,
      name: "AI Smart Camera",
      image: "https://images.unsplash.com/photo-1558089687-b23f9c241bcb?w=400&h=300&fit=crop",
      price: 15999,
      originalPrice: 17999,
      features: ["AI Detection", "Face Recognition", "Smart Alerts"],
      rating: 4.7,
      category: "AI"
    }
  ]

  // Auto slide every 5 seconds
  useEffect(() => {
    if (!isPlaying) return
    
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)
    
    return () => clearInterval(interval)
  }, [isPlaying, currentSlide])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % cameraSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + cameraSlides.length) % cameraSlides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const features = [
    {
      icon: Shield,
      title: 'Military Grade Security',
      description: 'Bank-level encryption and tamper-proof designs with advanced cybersecurity protocols',
      color: 'blue'
    },
    {
      icon: Wifi,
      title: 'Smart Wireless Technology',
      description: 'Seamless connectivity with 5G support and remote real-time monitoring capabilities',
      color: 'green'
    },
    {
      icon: Video,
      title: '4K Crystal Clear Imaging',
      description: 'Ultra HD video quality with Starlight night vision technology for perfect clarity',
      color: 'purple'
    },
    {
      icon: Clock,
      title: '24/7 Professional Monitoring',
      description: 'Round-the-clock expert support and instant alert systems for complete peace of mind',
      color: 'orange'
    }
  ]

  const stats = [
    { number: '500+', label: 'Businesses Secured', icon: Shield },
    { number: '1000+', label: 'Successful Installations', icon: Camera },
    { number: '24/7', label: 'Expert Support', icon: Clock },
    { number: '4.9★', label: 'Customer Rating', icon: Sparkles }
  ]

  const getGradient = (color) => {
    const gradients = {
      blue: 'from-blue-500 to-cyan-500',
      green: 'from-green-500 to-emerald-500',
      purple: 'from-purple-500 to-pink-500',
      orange: 'from-orange-500 to-red-500'
    }
    return gradients[color] || gradients.blue
  }

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Enhanced Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {cameraSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                index === currentSlide ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
              }`}
              style={{
                transform: `scale(1.1) translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`
              }}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`}></div>
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          ))}
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        {/* Slide Content with Enhanced Animations */}
        <div className="relative h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            {/* Animated Badge */}
            {cameraSlides[currentSlide].badge && (
              <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-lg rounded-full mb-8 border border-white/30 animate-pulse">
                <Zap className="h-4 w-4 text-yellow-400 mr-2" />
                <span className="text-sm font-semibold">{cameraSlides[currentSlide].badge}</span>
              </div>
            )}
            
            {/* Title with Typing Effect */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                {cameraSlides[currentSlide].title}
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
              {cameraSlides[currentSlide].description}
            </p>

            {/* Enhanced Features */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {cameraSlides[currentSlide].features.map((feature, idx) => (
                <div 
                  key={idx}
                  className="group flex items-center space-x-2 bg-white/10 backdrop-blur-lg rounded-full px-4 py-3 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <CheckCircle className="h-4 w-4 text-green-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/cameras" 
                className="group relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-500 transform hover:scale-105 hover:shadow-2xl flex items-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <span className="relative">Explore This Camera</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group relative border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <span className="relative">Get Free Consultation</span>
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Slider Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-6">
          {/* Play/Pause */}
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="group bg-white/20 backdrop-blur-lg hover:bg-white/30 rounded-2xl p-4 transition-all duration-500 hover:scale-110 border border-white/30"
          >
            {isPlaying ? 
              <Pause className="h-6 w-6 text-white group-hover:scale-110 transition-transform" /> : 
              <Play className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
            }
          </button>

          {/* Slide Indicators */}
          <div className="flex space-x-3">
            {cameraSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative rounded-full transition-all duration-500 hover:scale-125 ${
                  currentSlide === index 
                    ? 'bg-white w-12 scale-110' 
                    : 'bg-white/50 hover:bg-white/70 w-3'
                } h-3`}
              >
                {currentSlide === index && (
                  <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-75" />
                )}
              </button>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex space-x-3">
            <button 
              onClick={prevSlide}
              className="group bg-white/20 backdrop-blur-lg hover:bg-white/30 rounded-2xl p-4 transition-all duration-500 hover:scale-110 border border-white/30"
            >
              <ChevronLeft className="h-6 w-6 text-white group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={nextSlide}
              className="group bg-white/20 backdrop-blur-lg hover:bg-white/30 rounded-2xl p-4 transition-all duration-500 hover:scale-110 border border-white/30"
            >
              <ChevronRight className="h-6 w-6 text-white group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Enhanced Slide Counter */}
        <div className="absolute top-8 right-8 bg-black/50 backdrop-blur-lg rounded-2xl px-6 py-3 border border-white/20">
          <span className="text-white font-bold text-lg">
            <span className="text-blue-300">{currentSlide + 1}</span>
            <span className="text-white/50"> / {cameraSlides.length}</span>
          </span>
        </div>
      </section>

      {/* Featured Cameras Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
              <Sparkles className="h-4 w-4 mr-2" />
              FEATURED PRODUCTS
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Top <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Security Cameras</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our most popular and highly-rated security camera systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredCameras.map((camera, index) => (
              <div 
                key={camera.id}
                className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-4 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <img
                    src={camera.image}
                    alt={camera.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* View Button */}
                  <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-gray-900 p-3 rounded-full opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 hover:bg-gray-100">
                    <Eye className="h-5 w-5" />
                  </button>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    {camera.category}
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {camera.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(camera.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{camera.rating}</span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {camera.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors duration-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black text-gray-900">
                        ₹{camera.price.toLocaleString()}
                      </span>
                      {camera.originalPrice > camera.price && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ₹{camera.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white p-2 rounded-xl transition-all duration-300 transform hover:scale-110">
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link 
              to="/cameras"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
            >
              <span>View All Cameras</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-4">
              <Shield className="h-4 w-4 mr-2" />
              WHY CHOOSE US
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Why <span className="bg-gradient-to-r from-green-600 to-cyan-600 bg-clip-text text-transparent">Shyam Technology</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine cutting-edge surveillance technology with expert installation 
              to deliver security solutions that actually work for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group relative text-center p-8 rounded-3xl border-2 border-gray-100 hover:border-transparent bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-white transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl overflow-hidden"
              >
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${getGradient(feature.color)} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Animated Border */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${getGradient(feature.color)} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                  <div className="absolute inset-[2px] rounded-3xl bg-white" />
                </div>

                <div className="relative">
                  <div className={`bg-gradient-to-br ${getGradient(feature.color)} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                    <feature.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-purple-500/10"></div>
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="group space-y-4 p-6 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105"
              >
                <div className="bg-gradient-to-br from-white/10 to-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-blue-100 text-lg font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full text-sm font-semibold mb-6 border border-white/20">
            <Zap className="h-4 w-4 mr-2 text-yellow-400" />
            LIMITED TIME OFFER
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Ready to <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Secure Your Business</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get a free security audit and professional consultation. 
            Our experts will recommend the perfect CCTV solution tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/cameras"
              className="group relative bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-500 transform hover:scale-105 hover:shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative">View All Cameras</span>
            </Link>
            <button className="group relative border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <span className="relative">Call: +91 9876543210</span>
            </button>
          </div>
        </div>
      </section>

      {/* Add CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out; }
      `}</style>
    </div>
  )
}

export default Home