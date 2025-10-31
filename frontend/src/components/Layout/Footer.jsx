import React from 'react'
import { Link } from 'react-router-dom'
import { Camera, Phone, Mail, MapPin, Shield, Clock, Settings } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Camera className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">Shyam Technology</span>
            </Link>
            <p className="text-gray-300 mb-4 max-w-md">
              Leading provider of premium CCTV surveillance solutions in India. 
              We offer high-quality cameras, professional installation, and reliable after-sales support.
            </p>
            <div className="flex items-center space-x-4 text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@shyamtechnology.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/cameras" className="text-gray-300 hover:text-white transition-colors">Browse Cameras</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/bookings" className="text-gray-300 hover:text-white transition-colors">My Bookings</Link></li>
              <li><Link to="/admin" className="text-gray-300 hover:text-white transition-colors">Admin Panel</Link></li>
            </ul>
          </div>

          {/* Services & Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-300">
                <Shield className="h-4 w-4 text-green-400" />
                <span>Camera Installation</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Settings className="h-4 w-4 text-blue-400" />
                <span>Maintenance & Repair</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Clock className="h-4 w-4 text-yellow-400" />
                <span>24/7 Support</span>
              </li>
            </ul>
            
            <div className="mt-6">
              <h4 className="font-medium mb-2">Business Hours</h4>
              <p className="text-gray-300 text-sm">
                Mon - Sat: 9:00 AM - 6:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © 2024 Shyam Technology. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">Support</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer