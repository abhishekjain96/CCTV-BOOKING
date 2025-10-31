const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());

// Serve static files
app.use(express.json({ 
  limit: '50mb', // 50MB enough for most cases
  extended: true 
}));
app.use(express.urlencoded({ 
  extended: true, 
  limit: '50mb' 
}));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shyam_technology';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Import Models
const Camera = require('./models/Camera');
const Booking = require('./models/Booking');

// Routes - FIXED: Small case + plural (standard REST)
app.use('/api/cameras', require('./routes/Camera.jsx'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));

// Seed Data Route
app.post('/api/seed-data', async (req, res) => {
  try {
    console.log('🌱 Seeding sample data...');
    
    const sampleCameras = [
      {
        name: "4K Dome Camera Pro",
        description: "Professional 4K dome camera with night vision",
        fullDescription: "This professional 4K dome camera offers crystal clear video quality with advanced night vision capabilities. Perfect for indoor and outdoor surveillance.",
        price: 12499,
        originalPrice: 14999,
        category: "Dome",
        images: [
          "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1558002038-1055897e63b6?w=400&h=300&fit=crop"
        ],
        features: ["4K Resolution", "Night Vision", "Weatherproof", "Motion Detection"],
        specifications: [
          { key: "Resolution", value: "4K Ultra HD" },
          { key: "Night Vision", value: "30 meters" },
          { key: "Weatherproof", value: "IP67" }
        ],
        rating: 4.8,
        reviews: 124,
        warranty: "2 Years",
        inStock: true,
        isFeatured: true,
        badge: "BEST SELLER",
        installationPrice: 500,
        brand: "Shyam Pro"
      },
      {
        name: "Wireless Bullet Camera",
        description: "Wireless outdoor bullet camera with easy installation",
        fullDescription: "This wireless bullet camera provides hassle-free installation with excellent outdoor performance. Features include motion detection and mobile app control.",
        price: 8999,
        originalPrice: 10999,
        category: "Bullet",
        images: [
          "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd61b?w=400&h=300&fit=crop"
        ],
        features: ["Wireless", "1080p", "Motion Detection", "Mobile App"],
        specifications: [
          { key: "Resolution", value: "1080p Full HD" },
          { key: "Connectivity", value: "WiFi" },
          { key: "Power", value: "Battery/Solar" }
        ],
        rating: 4.6,
        reviews: 89,
        warranty: "1 Year",
        inStock: true,
        isFeatured: true,
        badge: "WIRELESS",
        installationPrice: 300,
        brand: "Shyam Smart"
      }
    ];

    // Clear existing data
    await Camera.deleteMany({});
    console.log('✅ Existing cameras deleted');

    // Insert new data
    await Camera.insertMany(sampleCameras);
    console.log('✅ Sample cameras inserted');

    res.json({
      success: true,
      message: 'Sample data added successfully',
      data: sampleCameras
    });
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    res.status(500).json({
      success: false,
      message: 'Error seeding data',
      error: error.message
    });
  }
});

// Basic Routes
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Shyam Technology Backend API', 
    version: '1.0.0',
    endpoints: {
      cameras: '/api/cameras',
      bookings: '/api/bookings',
      seedData: '/api/seed-data (POST)'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: 'Route not found',
    path: req.originalUrl 
  });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('🔥 Error:', err.stack);
  res.status(500).json({ 
    success: false,
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'production' ? {} : err.message 
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🎯 Server running on port ${PORT}`);
  console.log(`🌐 API: http://localhost:${PORT}/api`);
  console.log(`🌱 Seed Data: POST http://localhost:${PORT}/api/seed-data`);
});