const express = require('express');
const router = express.Router();
const Camera = require('../models/Camera.js'); // ✅ .jsx ADD KARO


// @desc    Get all cameras with advanced filtering
// @route   GET /api/cameras
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      search, 
      page = 1, 
      limit = 12,
      minPrice,
      maxPrice,
      featured,
      inStock,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;
    
    // Build filter object
    let filter = {};
    
    // Category filter
    if (category && category !== 'all') {
      filter.category = category;
    }
    
    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'features': { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }

    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }

    // Featured filter
    if (featured === 'true') {
      filter.isFeatured = true;
    }

    // Stock filter
    if (inStock === 'true') {
      filter.inStock = true;
    } else if (inStock === 'false') {
      filter.inStock = false;
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query
    const cameras = await Camera.find(filter)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Camera.countDocuments(filter);

    res.json({
      success: true,
      data: cameras,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      },
      filters: {
        categories: await Camera.distinct('category'),
        priceRange: {
          min: await Camera.find().sort({ price: 1 }).limit(1).then(cams => cams[0]?.price || 0),
          max: await Camera.find().sort({ price: -1 }).limit(1).then(cams => cams[0]?.price || 0)
        }
      }
    });
  } catch (error) {
    console.error('Get cameras error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching cameras',
      error: error.message
    });
  }
});

// @desc    Get featured cameras
// @route   GET /api/cameras/featured
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const featuredCameras = await Camera.find({ 
      isFeatured: true,
      inStock: true 
    })
    .limit(6)
    .sort({ rating: -1 })
    .select('-__v');

    res.json({
      success: true,
      data: featuredCameras
    });
  } catch (error) {
    console.error('Get featured cameras error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching featured cameras',
      error: error.message
    });
  }
});

// @desc    Get single camera
// @route   GET /api/cameras/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const camera = await Camera.findById(req.params.id).select('-__v');
    
    if (!camera) {
      return res.status(404).json({
        success: false,
        message: 'Camera not found'
      });
    }
    
    // Get related cameras (same category)
    const relatedCameras = await Camera.find({
      category: camera.category,
      _id: { $ne: camera._id },
      inStock: true
    })
    .limit(4)
    .select('name price images category rating')
    .sort({ rating: -1 });

    res.json({
      success: true,
      data: {
        ...camera.toObject(),
        relatedCameras
      }
    });
  } catch (error) {
    console.error('Get camera error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid camera ID'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while fetching camera',
      error: error.message
    });
  }
});

// @desc    Create new camera
// @route   POST /api/cameras
// @access  Private/Admin
router.post('/', async (req, res) => {
  try {
    const camera = new Camera(req.body);
    await camera.save();
    
    res.status(201).json({
      success: true,
      message: 'Camera created successfully',
      data: camera
    });
  } catch (error) {
    console.error('Create camera error:', error);
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors
      });
    }
    res.status(400).json({
      success: false,
      message: 'Error creating camera',
      error: error.message
    });
  }
});

// @desc    Update camera
// @route   PUT /api/cameras/:id
// @access  Private/Admin
router.put('/:id', async (req, res) => {
  try {
    const camera = await Camera.findByIdAndUpdate(
      req.params.id,
      req.body,
      { 
        new: true, 
        runValidators: true,
        context: 'query'
      }
    ).select('-__v');
    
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
    console.error('Update camera error:', error);
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors
      });
    }
    res.status(400).json({
      success: false,
      message: 'Error updating camera',
      error: error.message
    });
  }
});

// @desc    Delete camera
// @route   DELETE /api/cameras/:id
// @access  Private/Admin
router.delete('/:id', async (req, res) => {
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
    console.error('Delete camera error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting camera',
      error: error.message
    });
  }
});

module.exports = router;