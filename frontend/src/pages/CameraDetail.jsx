import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Calendar, Clock, MapPin, Check, Users, Shield, Truck } from 'lucide-react';
import { cameraAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import BookingModal from '../components/BookingModal';
import BookingSuccessModal from '../components/BookingSuccessModal'; // ✅ Import success modal

const CameraDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [camera, setCamera] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [successBooking, setSuccessBooking] = useState(null);

  useEffect(() => {
    loadCamera();
  }, [id]);

  const loadCamera = async () => {
    try {
      setLoading(true);
      const response = await cameraAPI.getById(id);
      setCamera(response.data.data);
    } catch (err) {
      setError('Camera not found');
      console.error('Error loading camera:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = () => {
    console.log('🎯 Book Appointment clicked');
    
    if (!user) {
      alert('Please login to book an appointment');
      navigate('/login');
      return;
    }
    
    if (!camera.inStock) {
      alert('This camera is currently out of stock');
      return;
    }
    
    console.log('✅ Opening booking modal');
    setShowBookingModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading camera details...</p>
        </div>
      </div>
    );
  }

  if (error || !camera) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Camera Not Found</h1>
          <p className="text-gray-600 mb-6">{error || 'The camera you are looking for does not exist.'}</p>
          <Link to="/cameras" className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition-colors">
            Browse Cameras
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/cameras" className="text-blue-600 hover:text-blue-700 font-semibold">
              ← Back to Cameras
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Secure Purchase</span>
              <Shield className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <img
                src={camera.images[selectedImage]}
                alt={camera.name}
                className="w-full h-96 object-cover rounded-2xl"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {camera.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl border-2 overflow-hidden ${
                    selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${camera.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Badge and Category */}
            <div className="flex items-center space-x-3">
              {camera.badge && (
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {camera.badge}
                </span>
              )}
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                {camera.category}
              </span>
              {camera.isFeatured && (
                <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  FEATURED
                </span>
              )}
            </div>

            {/* Camera Name */}
            <h1 className="text-4xl font-black text-gray-900 leading-tight">
              {camera.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-yellow-50 px-4 py-2 rounded-2xl">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(camera.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-lg font-bold text-gray-900">{camera.rating}</span>
              </div>
              <span className="text-gray-600">({camera.reviews} reviews)</span>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 text-lg leading-relaxed">{camera.description}</p>
            </div>

            {/* Full Description */}
            {camera.fullDescription && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Detailed Overview</h3>
                <p className="text-gray-600 leading-relaxed">{camera.fullDescription}</p>
              </div>
            )}

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {camera.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h3>
              <div className="bg-gray-50 rounded-2xl p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {camera.specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-600 font-medium">{spec.key}</span>
                      <span className="text-gray-900">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-6 border border-blue-100">
              <div className="flex items-baseline space-x-3 mb-4">
                <span className="text-4xl font-black text-gray-900">
                  ₹{camera.price.toLocaleString()}
                </span>
                {camera.originalPrice > camera.price && (
                  <span className="text-xl text-gray-500 line-through">
                    ₹{camera.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {camera.originalPrice > camera.price && (
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-xl font-bold text-lg mb-4 inline-block">
                  Save ₹{(camera.originalPrice - camera.price).toLocaleString()}
                </div>
              )}

              {/* Installation Price */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-600">Installation Charges</span>
                <span className="text-lg font-semibold text-gray-900">
                  +₹{(camera.installationPrice || 0).toLocaleString()}
                </span>
              </div>

              {/* Total Price */}
              <div className="flex justify-between items-center border-t border-blue-200 pt-4 mb-6">
                <span className="text-xl font-bold text-gray-900">Total Amount</span>
                <span className="text-2xl font-black text-blue-600">
                  ₹{(camera.price + (camera.installationPrice || 0)).toLocaleString()}
                </span>
              </div>

              {/* Stock Status */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  {camera.inStock ? (
                    <>
                      <Check className="h-5 w-5 text-green-600" />
                      <span className="text-green-700 font-semibold">In Stock</span>
                    </>
                  ) : (
                    <>
                      <span className="text-red-700 font-semibold">Out of Stock</span>
                    </>
                  )}
                </div>
                <span className="text-sm text-gray-500">
                  {camera.stockQuantity} units available
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleBookAppointment}
                  disabled={!camera.inStock}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-500 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                >
                  <Calendar className="h-6 w-6" />
                  <span className="text-lg">Book Installation Appointment</span>
                </button>

                <button className="w-full bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-2xl hover:border-gray-400 transition-colors flex items-center justify-center space-x-2">
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-white rounded-2xl p-4 border border-gray-100">
                <Truck className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="font-semibold text-gray-900">{camera.installation}</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-100">
                <Shield className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="font-semibold text-gray-900">{camera.warranty} Warranty</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-100">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="font-semibold text-gray-900">24/7 Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Booking Modal */}
      {showBookingModal && (
        <BookingModal
          camera={camera}
          onClose={() => setShowBookingModal(false)}
          onSuccess={(bookingData) => {
            setShowBookingModal(false);
            setSuccessBooking(bookingData);
          }}
        />
      )}

      {/* ✅ Success Modal */}
      {successBooking && (
        <BookingSuccessModal 
          booking={successBooking}
          onClose={() => {
            setSuccessBooking(null);
            navigate('/my-bookings');
          }}
        />
      )}
    </div>
  );
};

export default CameraDetail;