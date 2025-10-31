import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
// Add to existing api.js
export const bookingAPI = {
  create: (bookingData) => api.post('/bookings', bookingData),
  getMyBookings: () => api.get('/bookings/my-bookings'),
  getBooking: (id) => api.get(`/bookings/${id}`),
  getAvailability: (cameraId, params) => api.get(`/bookings/availability/${cameraId}`, { params }),
  updateStatus: (id, statusData) => api.put(`/bookings/${id}/status`, statusData),
  getAll: (params) => api.get('/bookings', { params }),
};


// Camera API calls - FIXED: Using /cameras endpoint
export const cameraAPI = {
  // Get all cameras
  getAll: () => api.get('/cameras'),
  
  // Get featured cameras for homepage
  getFeatured: () => api.get('/cameras/featured'),
  
  // Get single camera
  getById: (id) => api.get(`/cameras/${id}`),
  
  // Create new camera
  create: (cameraData) => api.post('/cameras', cameraData),
  
  // Update camera
  update: (id, cameraData) => api.put(`/cameras/${id}`, cameraData),
  
  // Delete camera
  delete: (id) => api.delete(`/cameras/${id}`),
};

// Demo data for initial development
export const demoCameras = [
  {
    _id: '1',
    name: "4K Ultra HD Dome Camera Pro",
    price: 12999,
    originalPrice: 15999,
    rating: 4.8,
    reviews: 234,
    images: [
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1585730061411-b1c47c1b16e0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25856cd63?w=800&h=600&fit=crop"
    ],
    category: "Dome",
    features: ["4K Resolution", "Color Night Vision", "Weatherproof IP67", "AI Motion Detection"],
    description: "Professional grade 4K dome camera with advanced AI features",
    fullDescription: "This 4K Ultra HD Dome Camera Pro offers crystal clear surveillance with cutting-edge features. Experience superior image quality with 4K resolution, enhanced night vision capabilities, and AI-powered smart detection.",
    isFeatured: true,
    badge: "BEST SELLER",
    inStock: true,
    stockQuantity: 15,
    warranty: "24 months",
    installation: "Professional installation included",
    specifications: [
      { key: "Resolution", value: "4K Ultra HD (3840x2160)" },
      { key: "Night Vision", value: "Color Night Vision, 30m range" },
      { key: "Weatherproof", value: "IP67 Rated" },
      { key: "Storage", value: "Cloud & Local SD Card" }
    ]
  },
  {
    _id: '2',
    name: "Wireless Bullet Camera Elite", 
    price: 8999,
    originalPrice: 11999,
    rating: 4.5,
    reviews: 167,
    images: [
      "https://images.unsplash.com/photo-1585730061411-b1c47c1b16e0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&h=600&fit=crop"
    ],
    category: "Bullet",
    features: ["Wireless", "1080p HD", "Motion Detection", "Mobile App"],
    description: "Easy installation wireless camera with mobile app control",
    fullDescription: "Wireless Bullet Camera Elite provides hassle-free installation with reliable wireless connectivity. Monitor your property remotely through our mobile app with real-time alerts.",
    isFeatured: true,
    badge: "WIRELESS",
    inStock: true,
    stockQuantity: 8,
    warranty: "12 months",
    installation: "Professional installation included",
    specifications: [
      { key: "Resolution", value: "1080p HD" },
      { key: "Connectivity", value: "WiFi & Ethernet" },
      { key: "Storage", value: "Cloud & Local" },
      { key: "Power", value: "AC Adapter" }
    ]
  },
  {
    _id: '3',
    name: "360° PTZ Professional Camera", 
    price: 24999,
    originalPrice: 29999,
    rating: 4.9,
    reviews: 89,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25856cd63?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&h=600&fit=crop"
    ],
    category: "PTZ",
    features: ["360° Coverage", "Auto Tracking", "30x Zoom", "Professional Grade"],
    description: "Professional PTZ camera with auto tracking technology",
    fullDescription: "360° PTZ Professional Camera offers complete area coverage with auto-tracking capabilities. Perfect for large commercial spaces requiring comprehensive surveillance.",
    isFeatured: true,
    badge: "PROFESSIONAL",
    inStock: true,
    stockQuantity: 5,
    warranty: "36 months",
    installation: "Professional installation included",
    specifications: [
      { key: "Coverage", value: "360° Pan & 90° Tilt" },
      { key: "Zoom", value: "30x Optical Zoom" },
      { key: "Tracking", value: "Auto Tracking" },
      { key: "Resolution", value: "4K Ultra HD" }
    ]
  },
  {
    _id: '4',
    name: "WiFi Home Security Camera",
    price: 4999,
    originalPrice: 6999,
    rating: 4.3,
    reviews: 312,
    images: [
      "https://images.unsplash.com/photo-1565980356593-3446a5fa6c4c?w=800&h=600&fit=crop"
    ],
    category: "WiFi",
    features: ["Easy Setup", "Two-Way Audio", "Cloud Storage", "Smart Home"],
    description: "Smart home WiFi camera with mobile app integration",
    fullDescription: "Perfect for home security, this WiFi camera offers easy setup and seamless integration with your smart home ecosystem.",
    isFeatured: false,
    badge: "SMART HOME",
    inStock: true,
    stockQuantity: 25,
    warranty: "12 months",
    installation: "DIY Installation",
    specifications: [
      { key: "Resolution", value: "1080p HD" },
      { key: "Audio", value: "Two-Way" },
      { key: "Connectivity", value: "WiFi" },
      { key: "Compatibility", value: "Smart Home" }
    ]
  }
];

// Mock API functions for development (until backend is ready)
export const mockCameraAPI = {
  getAll: () => Promise.resolve({ 
    data: { 
      success: true, 
      data: demoCameras,
      count: demoCameras.length
    } 
  }),
  
  getFeatured: () => Promise.resolve({ 
    data: { 
      success: true, 
      data: demoCameras.filter(camera => camera.isFeatured) 
    } 
  }),
  
  getById: (id) => {
    const camera = demoCameras.find(cam => cam._id === id);
    return Promise.resolve({ 
      data: { 
        success: !!camera, 
        data: camera 
      } 
    });
  },
  
  create: (cameraData) => {
    const newCamera = {
      _id: Date.now().toString(),
      ...cameraData,
      rating: 4.0,
      reviews: 0,
      createdAt: new Date().toISOString()
    };
    demoCameras.unshift(newCamera);
    return Promise.resolve({ 
      data: { 
        success: true, 
        message: 'Camera created successfully',
        data: newCamera 
      } 
    });
  },
  
  update: (id, cameraData) => {
    const index = demoCameras.findIndex(cam => cam._id === id);
    if (index !== -1) {
      demoCameras[index] = { ...demoCameras[index], ...cameraData };
      return Promise.resolve({ 
        data: { 
          success: true, 
          message: 'Camera updated successfully',
          data: demoCameras[index] 
        } 
      });
    }
    return Promise.reject(new Error('Camera not found'));
  },
  
  delete: (id) => {
    const index = demoCameras.findIndex(cam => cam._id === id);
    if (index !== -1) {
      demoCameras.splice(index, 1);
      return Promise.resolve({ 
        data: { 
          success: true, 
          message: 'Camera deleted successfully'
        } 
      });
    }
    return Promise.reject(new Error('Camera not found'));
  }
};

// Use mock data in development, real API in production
export const activeCameraAPI = process.env.NODE_ENV === 'development' ? mockCameraAPI : cameraAPI;
// Add to existing api.js
export const adminAPI = {
  // Cameras
  getCameras: (params) => api.get('/admin/cameras', { params }),
  createCamera: (cameraData) => api.post('/admin/cameras', cameraData),
  updateCamera: (id, cameraData) => api.put(`/admin/cameras/${id}`, cameraData),
  deleteCamera: (id) => api.delete(`/admin/cameras/${id}`),
  getCamera: (id) => api.get(`/admin/cameras/${id}`),
   getBookings: (params) => api.get('/bookings', { params }),
   getBookingDetails: (id) => api.get(`/bookings/admin/${id}`),

   updateBookingStatus: (id, statusData) => api.put(`/bookings/${id}/status`, statusData),
  
  // Stats
  getStats: () => api.get('/admin/stats'),
};

export default api;