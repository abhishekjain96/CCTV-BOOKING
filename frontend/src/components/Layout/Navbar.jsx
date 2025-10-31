import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Camera, User, LogOut, Menu, X, Calendar, Settings } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-2xl border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3" onClick={() => setIsMenuOpen(false)}>
            <Camera className="h-10 w-10 text-blue-600" />
            <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Shyam Tech
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-blue-600 font-semibold transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/cameras" 
              className="text-gray-700 hover:text-blue-600 font-semibold transition-colors"
            >
              Cameras
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-6">
                {/* My Bookings Link - ✅ ADDED */}
                <Link 
                  to="/my-bookings" 
                  className="flex items-center text-gray-700 hover:text-blue-600 font-semibold transition-colors"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  My Bookings
                </Link>

                {/* Admin Panel (Only for admin) */}
                {user.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    className="bg-red-600 text-white px-4 py-2 rounded-2xl font-semibold hover:bg-red-700 transition-colors flex items-center"
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Admin Panel
                  </Link>
                )}

                {/* Profile */}
                <Link 
                  to="/profile" 
                  className="flex items-center text-gray-700 hover:text-blue-600 font-semibold transition-colors"
                >
                  <User className="h-5 w-5 mr-2" />
                  Profile
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center text-gray-700 hover:text-red-600 font-semibold transition-colors"
                >
                  <LogOut className="h-5 w-5 mr-2" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="text-gray-700 hover:text-blue-600 font-semibold transition-colors"
                >
                  Login
                </Link>
                <Link 
                  to="/login" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-2xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-500 transform hover:scale-105"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-4">
              {/* Basic Links */}
              <Link 
                to="/" 
                className="text-gray-700 hover:text-blue-600 font-semibold transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/cameras" 
                className="text-gray-700 hover:text-blue-600 font-semibold transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Cameras
              </Link>
              
              {user ? (
                <>
                  {/* My Bookings - ✅ ADDED */}
                  <Link 
                    to="/my-bookings" 
                    className="flex items-center text-gray-700 hover:text-blue-600 font-semibold transition-colors py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Calendar className="h-5 w-5 mr-3" />
                    My Bookings
                  </Link>

                  {/* Admin Panel */}
                  {user.role === 'admin' && (
                    <Link 
                      to="/admin" 
                      className="bg-red-600 text-white px-4 py-3 rounded-2xl font-semibold hover:bg-red-700 transition-colors text-center flex items-center justify-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Admin Panel
                    </Link>
                  )}

                  {/* Profile */}
                  <Link 
                    to="/profile" 
                    className="flex items-center text-gray-700 hover:text-blue-600 font-semibold transition-colors py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="h-5 w-5 mr-3" />
                    Profile
                  </Link>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="flex items-center text-gray-700 hover:text-red-600 font-semibold transition-colors py-2 text-left"
                  >
                    <LogOut className="h-5 w-5 mr-3" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    className="text-gray-700 hover:text-blue-600 font-semibold transition-colors py-2 text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/login" 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-2xl font-semibold text-center hover:from-blue-700 hover:to-purple-700 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;