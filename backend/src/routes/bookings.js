const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Camera = require('../models/Camera');
const { auth, adminAuth } = require('../middleware/auth');

// Create new booking
// Create new booking
router.post('/', auth, async (req, res) => {
  try {
    console.log('📥 Booking Request Received:', req.body);
    console.log('👤 User:', req.user.id);
    
    const { cameraId, date, timeSlot, customerInfo, installationAddress } = req.body;
    
    // Validate required fields
    if (!cameraId || !date || !timeSlot || !customerInfo || !installationAddress) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check camera exists
    const camera = await Camera.findById(cameraId);
    if (!camera) {
      return res.status(404).json({
        success: false,
        message: 'Camera not found'
      });
    }

    // Check time slot availability
    const existingBooking = await Booking.findOne({
      cameraId,
      date,
      timeSlot,
      status: { $in: ['confirmed', 'pending'] }
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'This time slot is already booked. Please choose another time.'
      });
    }

    // ✅ Generate unique booking number
    const generateBookingNumber = () => {
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const randomStr = Math.random().toString(36).substr(2, 6).toUpperCase();
      return `ST${dateStr}${randomStr}`;
    };

    const bookingNumber = generateBookingNumber();

    // ✅ Create booking WITH bookingNumber
    const booking = new Booking({
      bookingNumber, // ✅ ADD THIS LINE
      cameraId,
      userId: req.user.id,
      date,
      timeSlot,
      customerInfo,
      installationAddress,
      totalAmount: camera.price + (camera.installationPrice || 0),
      cameraDetails: {
        name: camera.name,
        price: camera.price,
        installationPrice: camera.installationPrice || 0,
        images: camera.images
      },
      status: 'confirmed',
      paymentStatus: 'pending'
    });

    await booking.save();
    await booking.populate('cameraId userId');

    console.log('✅ Booking created successfully:', booking._id);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
    
  } catch (error) {
    console.error('❌ Booking Creation Error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
});

// Get user's bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate('cameraId')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message
    });
  }
});

// Get booking by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('cameraId')
      .populate('userId');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns the booking or is admin
    if (booking.userId._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching booking',
      error: error.message
    });
  }
});

// Update booking status (Admin only)
router.put('/:id/status', auth, adminAuth, async (req, res) => {
  try {
    const { status, adminNotes } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { 
        status,
        adminNotes,
        updatedAt: new Date()
      },
      { new: true }
    ).populate('cameraId userId');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      data: booking
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating booking status',
      error: error.message
    });
  }
});

// Get available time slots for a date
router.get('/availability/:cameraId', async (req, res) => {
  try {
    const { cameraId } = req.params;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Date is required'
      });
    }

    const bookings = await Booking.find({
      cameraId,
      date,
      status: { $in: ['confirmed', 'pending'] }
    });

    const bookedSlots = bookings.map(booking => booking.timeSlot);

    // All available time slots
    const allSlots = [
      '09:00 AM - 11:00 AM',
      '11:00 AM - 01:00 PM', 
      '01:00 PM - 03:00 PM',
      '03:00 PM - 05:00 PM',
      '05:00 PM - 07:00 PM'
    ];

    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

    res.json({
      success: true,
      data: {
        bookedSlots,
        availableSlots,
        allSlots
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error checking availability',
      error: error.message
    });
  }
});

// Get all bookings (Admin only)
router.get('/', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    const query = status ? { status } : {};

    const bookings = await Booking.find(query)
      .populate('cameraId')
      .populate('userId')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      data: bookings,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message
    });
  }
});

module.exports = router;