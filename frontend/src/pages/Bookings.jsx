import React from 'react'
import { Calendar, Clock, MapPin, User, Phone } from 'lucide-react'

const Bookings = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My Bookings
          </h1>
          <p className="text-xl text-gray-600">
            Manage your camera installation and service bookings
          </p>
        </div>

        {/* Bookings Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No Bookings Yet</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              You haven't made any bookings yet. Browse our cameras and book your first installation to get started!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/cameras"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Browse Cameras
              </a>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300">
                Contact Support
              </button>
            </div>
          </div>

          {/* Booking Process Info */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">How to Book</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-2xl">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">1</div>
                <h5 className="font-bold text-gray-900 mb-2">Choose Camera</h5>
                <p className="text-gray-600 text-sm">Select from our premium CCTV cameras</p>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-2xl">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">2</div>
                <h5 className="font-bold text-gray-900 mb-2">Book Installation</h5>
                <p className="text-gray-600 text-sm">Schedule professional installation</p>
              </div>
              <div className="text-center p-6 bg-purple-50 rounded-2xl">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">3</div>
                <h5 className="font-bold text-gray-900 mb-2">Get Protected</h5>
                <p className="text-gray-600 text-sm">Enjoy 24/7 security monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Bookings