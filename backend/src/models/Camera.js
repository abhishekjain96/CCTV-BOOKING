const mongoose = require('mongoose');

const cameraSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Camera name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  fullDescription: {
    type: String,
    required: [true, 'Full description is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  originalPrice: {
    type: Number,
    required: [true, 'Original price is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: ['Dome', 'Bullet', 'PTZ', 'WiFi', 'AI', 'IP', 'Analog'],
      message: '{VALUE} is not a valid category'
    }
  },
  images: [{
    type: String,
    required: [true, 'At least one image is required']
  }],
  features: [{
    type: String,
    required: [true, 'Features are required']
  }],
  specifications: [{
    key: {
      type: String,
      required: true
    },
    value: {
      type: String,
      required: true
    }
  }],
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot be more than 5']
  },
  reviews: {
    type: Number,
    default: 0
  },
  warranty: {
    type: String,
    default: '1 Year'
  },
  inStock: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  badge: {
    type: String,
    default: ''
  },
  installationPrice: {
    type: Number,
    default: 0
  },
  stockQuantity: {
    type: Number,
    default: 10
  },
  brand: {
    type: String,
    default: 'Shyam Technology'
  }
}, {
  timestamps: true
});

// Add index for better search performance
cameraSchema.index({ name: 'text', description: 'text', features: 'text' });
cameraSchema.index({ category: 1 });
cameraSchema.index({ isFeatured: 1 });

module.exports = mongoose.model('Camera', cameraSchema);