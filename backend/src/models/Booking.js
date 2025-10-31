const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // ✅ Booking Number - Auto-generated
  bookingNumber: {
    type: String,
    unique: true,
    required: true
  },
  
  cameraId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Camera',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true,
    enum: [
      '09:00 AM - 11:00 AM',
      '11:00 AM - 01:00 PM', 
      '01:00 PM - 03:00 PM',
      '03:00 PM - 05:00 PM',
      '05:00 PM - 07:00 PM'
    ]
  },
  customerInfo: {
    fullName: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    alternatePhone: String
  },
  installationAddress: {
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: {
      type: String,
      required: true
    },
    landmark: String
  },
  totalAmount: {
    type: Number,
    required: true
  },
  cameraDetails: {
    name: String,
    price: Number,
    installationPrice: Number,
    images: [String]
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  adminNotes: String,
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  }
}, {
  timestamps: true
});

// ✅ Auto-generate unique booking number
bookingSchema.pre('save', async function(next) {
  if (this.isNew) {
    let isUnique = false;
    let bookingNumber;
    
    while (!isUnique) {
      // Format: STYYYYMMDDXXXXX (ST + Date + Random)
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const randomStr = Math.random().toString(36).substr(2, 5).toUpperCase();
      bookingNumber = `ST${dateStr}${randomStr}`;
      
      // Check if unique
      const existing = await mongoose.model('Booking').findOne({ bookingNumber });
      if (!existing) {
        isUnique = true;
      }
    }
    
    this.bookingNumber = bookingNumber;
  }
  next();
});

// Index for availability checks
bookingSchema.index({ cameraId: 1, date: 1, timeSlot: 1 });

module.exports = mongoose.model('Booking', bookingSchema);