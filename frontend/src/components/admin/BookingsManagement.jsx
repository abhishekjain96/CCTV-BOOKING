import React, { useState } from 'react';
import { Check, X, Clock, Truck, Eye } from 'lucide-react';
import BookingSuccessModal from '../BookingSuccessModal'; // ✅ Import success modal

const BookingsManagement = ({ bookings, bookingStats, onUpdateStatus, loading }) => {
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [statusModal, setStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false); // ✅ Success modal state
  const [viewModal, setViewModal] = useState(false); // ✅ View modal state

  const handleStatusUpdate = (booking, status) => {
    setSelectedBooking(booking);
    setNewStatus(status);
    setStatusModal(true);
  };

  const confirmStatusUpdate = () => {
    onUpdateStatus(selectedBooking._id, newStatus, adminNotes);
    setStatusModal(false);
    setSelectedBooking(null);
    setAdminNotes('');
    
    // ✅ SUCCESS MODAL: Show animation when status is confirmed
    if (newStatus === 'confirmed') {
      setShowSuccessModal(true);
    }
  };

  // ✅ VIEW FUNCTION: Handle view button click
  const handleViewBooking = (booking) => {
    setSelectedBooking(booking);
    setViewModal(true);
  };

  // ✅ CLOSE SUCCESS MODAL
  const closeSuccessModal = () => {
    setShowSuccessModal(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <Check className="h-4 w-4" />;
      case 'confirmed': return <Truck className="h-4 w-4" />;
      case 'cancelled': return <X className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100">
      {/* Stats - Same as before */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Bookings Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-2xl">
            <div className="text-2xl font-black text-blue-600">{bookingStats.total || 0}</div>
            <div className="text-sm text-blue-600">Total</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-2xl">
            <div className="text-2xl font-black text-green-600">{bookingStats.completed || 0}</div>
            <div className="text-sm text-green-600">Completed</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-2xl">
            <div className="text-2xl font-black text-yellow-600">{bookingStats.confirmed || 0}</div>
            <div className="text-sm text-yellow-600">Confirmed</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-2xl">
            <div className="text-2xl font-black text-red-600">{bookingStats.cancelled || 0}</div>
            <div className="text-sm text-red-600">Cancelled</div>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Booking</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customer</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date & Time</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Amount</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                  No bookings found
                </td>
              </tr>
            ) : (
              bookings.map(booking => (
                <tr key={booking._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{booking.bookingNumber}</div>
                      <div className="text-sm text-gray-500">{booking.cameraDetails?.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{booking.customerInfo?.fullName}</div>
                      <div className="text-sm text-gray-500">{booking.customerInfo?.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {new Date(booking.date).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-500">{booking.timeSlot}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">
                      ₹{booking.totalAmount?.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1 capitalize">{booking.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      {booking.status === 'confirmed' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(booking, 'completed')}
                            className="bg-green-600 text-white p-2 rounded-xl hover:bg-green-700 transition-colors"
                            title="Mark Completed"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(booking, 'cancelled')}
                            className="bg-red-600 text-white p-2 rounded-xl hover:bg-red-700 transition-colors"
                            title="Cancel Booking"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      {/* ✅ FIXED VIEW BUTTON */}
                      <button
                        onClick={() => handleViewBooking(booking)}
                        className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Status Update Modal - Same as before */}
      {statusModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Update Booking Status
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Notes
                </label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Add notes for the customer..."
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setStatusModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmStatusUpdate}
                  className="px-4 py-2 bg-blue-600 text-white rounded-2xl hover:bg-blue-700"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ✅ VIEW BOOKING MODAL */}
      {viewModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Booking Details</h2>
              <button onClick={() => setViewModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Booking Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Booking ID</h3>
                  <p className="text-gray-600">{selectedBooking.bookingNumber}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Status</h3>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedBooking.status)}`}>
                    {getStatusIcon(selectedBooking.status)}
                    <span className="ml-1 capitalize">{selectedBooking.status}</span>
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Date</h3>
                  <p className="text-gray-600">{new Date(selectedBooking.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Time Slot</h3>
                  <p className="text-gray-600">{selectedBooking.timeSlot}</p>
                </div>
              </div>

              {/* Customer Information */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Customer Details</h3>
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p><strong>Name:</strong> {selectedBooking.customerInfo?.fullName}</p>
                  <p><strong>Email:</strong> {selectedBooking.customerInfo?.email}</p>
                  <p><strong>Phone:</strong> {selectedBooking.customerInfo?.phone}</p>
                  {selectedBooking.customerInfo?.alternatePhone && (
                    <p><strong>Alternate Phone:</strong> {selectedBooking.customerInfo.alternatePhone}</p>
                  )}
                </div>
              </div>

              {/* Installation Address */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Installation Address</h3>
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p><strong>Address:</strong> {selectedBooking.installationAddress?.street}</p>
                  <p><strong>City:</strong> {selectedBooking.installationAddress?.city}</p>
                  <p><strong>State:</strong> {selectedBooking.installationAddress?.state}</p>
                  <p><strong>PIN Code:</strong> {selectedBooking.installationAddress?.pincode}</p>
                  {selectedBooking.installationAddress?.landmark && (
                    <p><strong>Landmark:</strong> {selectedBooking.installationAddress.landmark}</p>
                  )}
                </div>
              </div>

              {/* Camera Details */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Camera Details</h3>
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p><strong>Camera:</strong> {selectedBooking.cameraDetails?.name}</p>
                  <p><strong>Amount:</strong> ₹{selectedBooking.totalAmount?.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ✅ SUCCESS MODAL - Green Tick Animation */}
      {showSuccessModal && selectedBooking && (
        <BookingSuccessModal 
          booking={selectedBooking}
          onClose={closeSuccessModal}
        />
      )}
    </div>
  );
};

export default BookingsManagement;