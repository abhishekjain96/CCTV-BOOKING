import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, User, Phone, Check, Star, ExternalLink } from 'lucide-react';
import { bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const BookingModal = ({ camera, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [latestBooking, setLatestBooking] = useState(null);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    alternatePhone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  });

  useEffect(() => {
    if (selectedDate) {
      checkAvailability();
    }
  }, [selectedDate]);

  const checkAvailability = async () => {
    try {
      const response = await bookingAPI.getAvailability(camera._id, { date: selectedDate });
      setAvailableSlots(response.data.data.availableSlots);
    } catch (error) {
      console.error('Error checking availability:', error);
    }
  };

  const handleDateSelect = (date) => {
    console.log('📅 Date selected:', date);
    setSelectedDate(date);
    setSelectedSlot('');
    setStep(2);
  };

  const handleSlotSelect = (slot) => {
    console.log('⏰ Slot selected:', slot);
    setSelectedSlot(slot);
    setStep(3);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('🚀 Starting booking process...');
      
      const bookingData = {
        cameraId: camera._id,
        date: selectedDate,
        timeSlot: selectedSlot,
        customerInfo: {
          fullName: formData.fullName?.trim() || '',
          email: formData.email?.trim() || '',
          phone: formData.phone?.trim() || '',
          alternatePhone: formData.alternatePhone?.trim() || ''
        },
        installationAddress: {
          street: formData.street?.trim() || '',
          city: formData.city?.trim() || '',
          state: formData.state?.trim() || '',
          pincode: formData.pincode?.trim() || '',
          landmark: formData.landmark?.trim() || ''
        }
      };

      console.log('📤 Booking data being sent:', bookingData);

      // ✅ Validate all required fields
      if (!bookingData.customerInfo.fullName || !bookingData.customerInfo.email || 
          !bookingData.customerInfo.phone || !bookingData.installationAddress.street ||
          !bookingData.installationAddress.city || !bookingData.installationAddress.state ||
          !bookingData.installationAddress.pincode) {
        setError('Please fill all required fields');
        setLoading(false);
        return;
      }

      const response = await bookingAPI.create(bookingData);
      console.log('✅ Booking successful:', response.data);
      
      // ✅ SET LATEST BOOKING DATA AND SHOW SUCCESS MODAL
      const bookingResponse = response.data.data;
      setLatestBooking({
        bookingNumber: bookingResponse.bookingNumber,
        date: selectedDate,
        timeSlot: selectedSlot,
        installationAddress: {
          city: formData.city
        }
      });
      
      setShowSuccessModal(true);
      
    } catch (error) {
      console.error('❌ Booking Error:', error);
      console.error('❌ Error response:', error.response?.data);
      setError(error.response?.data?.message || 'Error creating booking');
    } finally {
      setLoading(false);
    }
  };

  // ✅ SUCCESS MODAL COMPONENT (Same as your existing one)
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

  // Generate next 7 days
  const getNextDays = () => {
    const days = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const totalAmount = camera.price + (camera.installationPrice || 0);

  // ✅ CLOSE SUCCESS MODAL HANDLER
  const closeSuccessModal = () => {
    setShowSuccessModal(false);
    onSuccess(); // Call parent success handler
    onClose(); // Close booking modal
  };

  return (
    <>
      {/* Main Booking Modal */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Book Installation</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              {[1, 2, 3].map((stepNum) => (
                <div key={stepNum} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= stepNum ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    {step > stepNum ? <Check className="h-4 w-4" /> : stepNum}
                  </div>
                  {stepNum < 3 && (
                    <div className={`w-16 h-1 mx-2 ${
                      step > stepNum ? 'bg-blue-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-600 mt-2">
              <span>Select Date</span>
              <span>Choose Time</span>
              <span>Details</span>
            </div>
          </div>

          <div className="p-6">
            
            {/* Step 1: Date Selection */}
            {step === 1 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                  Select Installation Date
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {getNextDays().map((date) => (
                    <button
                      key={date}
                      onClick={() => handleDateSelect(date)}
                      className="p-4 border-2 border-gray-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
                    >
                      <div className="text-lg font-semibold text-gray-900">
                        {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
                      </div>
                      <div className="text-2xl font-black text-gray-900">
                        {new Date(date).getDate()}
                      </div>
                      <div className="text-sm text-gray-600">
                        {new Date(date).toLocaleDateString('en-US', { month: 'short' })}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Time Slot Selection */}
            {step === 2 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-blue-600" />
                  Available Time Slots for {new Date(selectedDate).toLocaleDateString()}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableSlots.length > 0 ? (
                    availableSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => handleSlotSelect(slot)}
                        className="p-4 border-2 border-green-200 bg-green-50 rounded-2xl hover:border-green-500 hover:bg-green-100 transition-colors text-center"
                      >
                        <div className="text-lg font-semibold text-green-800">{slot}</div>
                        <div className="text-sm text-green-600">Available</div>
                      </button>
                    ))
                  ) : (
                    <div className="col-span-2 text-center py-8">
                      <p className="text-gray-600">No available slots for this date.</p>
                      <button
                        onClick={() => setStep(1)}
                        className="text-blue-600 hover:text-blue-700 font-semibold mt-2"
                      >
                        Choose another date
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Customer Details */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2 text-blue-600" />
                  Customer & Installation Details
                </h3>

                {/* Selected Appointment */}
                <div className="bg-blue-50 rounded-2xl p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-blue-900">
                        {new Date(selectedDate).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="text-blue-700">{selectedSlot}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
                    >
                      Change
                    </button>
                  </div>
                </div>

                {/* Customer Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alternate Phone
                    </label>
                    <input
                      type="tel"
                      name="alternatePhone"
                      value={formData.alternatePhone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                {/* Installation Address */}
                <div>
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                    Installation Address
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="House no, Street, Area"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          State *
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="State"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="123456"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Landmark
                      </label>
                      <input
                        type="text"
                        name="landmark"
                        value={formData.landmark}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Nearby landmark (optional)"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Order Summary</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">{camera.name}</span>
                      <span className="font-semibold">₹{camera.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Installation Charges</span>
                      <span className="font-semibold">₹{(camera.installationPrice || 0).toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 flex justify-between">
                      <span className="text-lg font-bold text-gray-900">Total Amount</span>
                      <span className="text-lg font-black text-blue-600">₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                    <p className="text-red-700">{error}</p>
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Booking...</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Confirm Booking</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ✅ SUCCESS MODAL - Green Tick Animation */}
      {showSuccessModal && latestBooking && (
        <BookingSuccessModal 
          booking={latestBooking}
          onClose={closeSuccessModal}
        />
      )}
    </>
  );
};

export default BookingModal;