import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Check, X, Clock4, Truck } from 'lucide-react';
import { bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await bookingAPI.getMyBookings();
      setBookings(response.data.data);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <Check className="h-5 w-5 text-green-600" />;
      case 'confirmed':
        return <Truck className="h-5 w-5 text-blue-600" />;
      case 'cancelled':
        return <X className="h-5 w-5 text-red-600" />;
      default:
        return <Clock4 className="h-5 w-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Bookings</span>
          </h1>
          <p className="text-xl text-gray-600">
            Track your camera installation appointments
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl shadow-xl">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Bookings Yet</h3>
            <p className="text-gray-600 mb-6">You haven't booked any camera installations yet.</p>
            <a
              href="/cameras"
              className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Browse Cameras
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map(booking => (
              <div key={booking._id} className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    
                    {/* Camera Info */}
                    <div className="flex-1">
                      <div className="flex items-start space-x-4">
                        <img
                          src={booking.cameraId.images[0]}
                          alt={booking.cameraId.name}
                          className="w-20 h-20 object-cover rounded-2xl"
                        />
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {booking.cameraId.name}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(booking.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{booking.timeSlot}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>{booking.installationAddress.city}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Status & Amount */}
                    <div className="mt-4 lg:mt-0 lg:text-right">
                      <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold mb-2 ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                        <span className="capitalize">{booking.status}</span>
                      </div>
                      <div className="text-2xl font-black text-gray-900">
                        ₹{booking.totalAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Customer & Address Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-gray-200">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Customer Information</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div>{booking.customerInfo.fullName}</div>
                        <div>{booking.customerInfo.email}</div>
                        <div>{booking.customerInfo.phone}</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Installation Address</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div>{booking.installationAddress.street}</div>
                        <div>
                          {booking.installationAddress.city}, {booking.installationAddress.state} - {booking.installationAddress.pincode}
                        </div>
                        {booking.installationAddress.landmark && (
                          <div>Landmark: {booking.installationAddress.landmark}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Admin Notes */}
                  {booking.adminNotes && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-2xl">
                      <h4 className="font-semibold text-blue-900 mb-1">Admin Notes</h4>
                      <p className="text-blue-800 text-sm">{booking.adminNotes}</p>
                    </div>
                  )}
                </div>

                {/* Timeline */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div>
                      <strong>Booked on:</strong> {new Date(booking.createdAt).toLocaleDateString()}
                    </div>
                    {booking.updatedAt !== booking.createdAt && (
                      <div>
                        <strong>Last updated:</strong> {new Date(booking.updatedAt).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;