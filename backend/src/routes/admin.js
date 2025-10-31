const express = require('express');
const router = express.Router();
const Camera = require('../models/Camera');
const { auth, adminAuth } = require('../middleware/auth');

// Get all cameras (with pagination for admin)
router.get('/cameras', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    const query = search ? {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    } : {};

    const cameras = await Camera.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Camera.countDocuments(query);

    res.json({
      success: true,
      data: cameras,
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
      message: 'Error fetching cameras',
      error: error.message
    });
  }
});

// Create new camera
router.post('/cameras', auth, adminAuth, async (req, res) => {
  try {
    const cameraData = req.body;
    
    const camera = new Camera(cameraData);
    await camera.save();

    res.status(201).json({
      success: true,
      message: 'Camera created successfully',
      data: camera
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating camera',
      error: error.message
    });
  }
});

// Update camera
router.put('/cameras/:id', auth, adminAuth, async (req, res) => {
  try {
    const camera = await Camera.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: 'Camera not found'
      });
    }

    res.json({
      success: true,
      message: 'Camera updated successfully',
      data: camera
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating camera',
      error: error.message
    });
  }
});

// Delete camera
router.delete('/cameras/:id', auth, adminAuth, async (req, res) => {
  try {
    const camera = await Camera.findByIdAndDelete(req.params.id);

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: 'Camera not found'
      });
    }

    res.json({
      success: true,
      message: 'Camera deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting camera',
      error: error.message
    });
  }
});
// Update camera route - DETAILED DEBUGGING
router.put('/cameras/:id', auth, adminAuth, async (req, res) => {
  try {
    console.log('=== 🔄 CAMERA UPDATE REQUEST ===');
    console.log('Camera ID:', req.params.id);
    console.log('Request Body:', JSON.stringify(req.body, null, 2));
    console.log('=== 🏁 END REQUEST ===');
    
    const camera = await Camera.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!camera) {
      console.log('❌ Camera not found with ID:', req.params.id);
      return res.status(404).json({
        success: false,
        message: 'Camera not found'
      });
    }

    console.log('✅ Camera updated successfully:', camera.name);
    
    res.json({
      success: true,
      message: 'Camera updated successfully',
      data: camera
    });
  } catch (error) {
    console.error('=== ❌ CAMERA UPDATE ERROR ===');
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    console.error('Error Stack:', error.stack);
    
    if (error.name === 'ValidationError') {
      console.error('Validation Errors:', error.errors);
    }
    if (error.name === 'CastError') {
      console.error('Cast Error Details:', error);
    }
    console.log('=== 🏁 END ERROR ===');
    
    res.status(400).json({
      success: false,
      message: 'Error updating camera',
      error: error.message
    });
  }
});

// Get camera by ID
router.get('/cameras/:id', auth, adminAuth, async (req, res) => {
  try {
    const camera = await Camera.findById(req.params.id);

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: 'Camera not found'
      });
    }

    res.json({
      success: true,
      data: camera
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching camera',
      error: error.message
    });
  }
});

// Get dashboard stats
router.get('/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalCameras = await Camera.countDocuments();
    const featuredCameras = await Camera.countDocuments({ isFeatured: true });
    const outOfStock = await Camera.countDocuments({ inStock: false });
    
    // Category-wise counts
    const categories = await Camera.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalCameras,
        featuredCameras,
        outOfStock,
        categories
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching stats',
      error: error.message
    });
  }
});

module.exports = router;