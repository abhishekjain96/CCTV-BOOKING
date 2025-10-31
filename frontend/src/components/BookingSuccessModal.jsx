import React, { useEffect, useState } from 'react';
import { Check, Calendar, Clock, MapPin, Star, ExternalLink } from 'lucide-react';

const BookingSuccessModal = ({ booking, onClose }) => {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    setShowAnimation(true);
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full transform transition-all duration-500 scale-95 hover:scale-100">
        
        {/* Green Tick Animation */}
        <div className="p-8 text-center">
          <div className={`relative inline-flex items-center justify-center mb-6 ${showAnimation ? 'animate-bounce' : ''}`}>
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-20 h-20 bg-green-200 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center transform transition-all duration-1000 scale-0 animate-ping">
                  <Check className="h-10 w-10 text-white" />
                </div>
                <Check className="h-10 w-10 text-white absolute" />
              </div>
            </div>
          </div>

          {/* Success Message */}
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            Congratulations! 🎉
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            Your booking has been <span className="text-green-600 font-bold">confirmed</span>
          </p>
          <p className="text-gray-500 mb-6">
            Our team will contact you shortly for installation
          </p>

          {/* Booking Details */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-6 text-left">
            <div className="flex items-center space-x-2 mb-3">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-gray-900">
                {new Date(booking.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 mb-3">
              <Clock className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-gray-900">{booking.timeSlot}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-gray-900">{booking.installationAddress.city}</span>
            </div>
          </div>

          {/* Booking Number */}
          <div className="bg-blue-50 rounded-2xl p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Booking Reference</p>
            <p className="text-xl font-black text-blue-600">{booking.bookingNumber}</p>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <button
              onClick={onClose}
              className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-2xl hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Star className="h-5 w-5" />
              <span>Continue Browsing</span>
            </button>
            
            <button
              onClick={() => window.location.href = '/my-bookings'}
              className="w-full bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-2xl hover:border-gray-400 transition-colors flex items-center justify-center space-x-2"
            >
              <ExternalLink className="h-5 w-5" />
              <span>View My Bookings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccessModal;