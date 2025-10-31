import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Upload, Camera, Search, Save, X, Users, Package, Star, BarChart3, Calendar } from 'lucide-react';
import { adminAPI } from '../services/api';
import CameraForm from '../components/admin/CameraForm';
import BookingsManagement from '../components/admin/BookingsManagement'; // ✅ Import bookings management

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [cameras, setCameras] = useState([]);
  const [bookings, setBookings] = useState([]); // ✅ Add bookings state
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [bookingStats, setBookingStats] = useState({}); // ✅ Add booking stats
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCamera, setEditingCamera] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ DEFINE loadBooking
  // s BEFORE useEffect

  // ✅ ADD THIS STATE at the top with other states
const [newCamera, setNewCamera] = useState({
  name: '',
  price: '',
  originalPrice: '',
  category: 'Dome',
  description: '',
  fullDescription: '',
  features: [''],
  specifications: [{ key: '', value: '' }],
  images: [''],
  inStock: true,
  isFeatured: false,
  stockQuantity: 10,
  warranty: '12 months',
  installation: 'Professional installation included',
  badge: '',
  brand: 'Shyam Tech',
  rating: 4.5,
  reviews: 0
});
  // Load bookings function - IMPROVED VERSION
const loadBookings = async () => {
  try {
    setLoading(true);
    console.log('📡 Loading bookings...');
    
    const response = await adminAPI.getBookings();
    console.log('✅ Bookings loaded:', response.data);
    
    setBookings(response.data.data || []);
    
    // Calculate booking stats
    const statsData = {
      total: response.data.data?.length || 0,
      confirmed: response.data.data?.filter(b => b.status === 'confirmed').length || 0,
      completed: response.data.data?.filter(b => b.status === 'completed').length || 0,
      cancelled: response.data.data?.filter(b => b.status === 'cancelled').length || 0
    };
    setBookingStats(statsData);
    
  } catch (error) {
    console.error('❌ Error loading bookings:', error);
    console.error('Error details:', error.response?.data);
    setBookings([]);
    setBookingStats({ total: 0, confirmed: 0, completed: 0, cancelled: 0 });
  } finally {
    setLoading(false);
  }
};

  // ✅ DEFINE loadCameras BEFORE useEffect
  const loadCameras = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getCameras({ search: searchTerm });
      setCameras(response.data.data);
    } catch (error) {
      console.error('Error loading cameras:', error);
      alert('Error loading cameras: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  // ✅ DEFINE loadStats BEFORE useEffect
  const loadStats = async () => {
    try {
      const response = await adminAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  // ✅ DEFINE handleUpdateBookingStatus BEFORE useEffect
  const handleUpdateBookingStatus = async (bookingId, newStatus, adminNotes = '') => {
    try {
      await adminAPI.updateBookingStatus(bookingId, { status: newStatus, adminNotes });
      loadBookings(); // Refresh list
      alert('Booking status updated successfully!');
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Error updating booking status');
    }
  };

  // ✅ NOW USE useEffect AFTER function definitions
  useEffect(() => {
    if (activeTab === 'cameras') {
      loadCameras();
    } else if (activeTab === 'dashboard') {
      loadStats();
    } else if (activeTab === 'bookings') {
      loadBookings();
    }
  }, [activeTab]);

  const handleAddCamera = async () => {
    try {
      const cameraData = {
        ...newCamera,
        price: parseInt(newCamera.price),
        originalPrice: parseInt(newCamera.originalPrice) || parseInt(newCamera.price),
        stockQuantity: parseInt(newCamera.stockQuantity),
        features: newCamera.features.filter(f => f.trim() !== ''),
        specifications: newCamera.specifications.filter(s => s.key.trim() !== '' && s.value.trim() !== ''),
        images: newCamera.images.filter(img => img.trim() !== '')
      }

      const response = await adminAPI.createCamera(cameraData)
      setCameras([response.data.data, ...cameras])
      setShowAddModal(false)
      resetForm()
      loadStats() // Refresh stats
      alert('Camera added successfully!')
    } catch (error) {
      console.error('Error adding camera:', error)
      alert('Error adding camera: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleEditCamera = (camera) => {
    setEditingCamera(camera)
    setNewCamera({
      name: camera.name,
      price: camera.price.toString(),
      originalPrice: camera.originalPrice?.toString() || camera.price.toString(),
      category: camera.category,
      description: camera.description,
      fullDescription: camera.fullDescription || '',
      features: camera.features.length > 0 ? camera.features : [''],
      specifications: camera.specifications?.length > 0 ? camera.specifications : [{ key: '', value: '' }],
      images: camera.images?.length > 0 ? camera.images : [''],
      inStock: camera.inStock,
      isFeatured: camera.isFeatured,
      stockQuantity: camera.stockQuantity?.toString() || '10',
      warranty: camera.warranty || '12 months',
      installation: camera.installation || 'Professional installation included',
      badge: camera.badge || '',
      brand: camera.brand || 'Shyam Tech',
      rating: camera.rating || 4.5,
      reviews: camera.reviews || 0
    })
    setShowAddModal(true)
  }

  const handleUpdateCamera = async () => {
  try {
    console.log('🔄 Starting camera update...');
    
    const cameraData = {
      name: newCamera.name.trim(),
      description: newCamera.description.trim(),
      fullDescription: newCamera.fullDescription?.trim() || '',
      price: Number(newCamera.price),
      originalPrice: Number(newCamera.originalPrice) || Number(newCamera.price),
      category: newCamera.category,
      features: newCamera.features.filter(f => f.trim() !== ''),
      specifications: newCamera.specifications.filter(s => 
        s.key.trim() !== '' && s.value.trim() !== ''
      ),
      images: newCamera.images.filter(img => img.trim() !== ''),
      inStock: Boolean(newCamera.inStock),
      isFeatured: Boolean(newCamera.isFeatured),
      stockQuantity: Number(newCamera.stockQuantity) || 0,
      warranty: newCamera.warranty?.trim() || '12 months',
      installation: newCamera.installation?.trim() || 'Professional installation included',
      badge: newCamera.badge?.trim() || '',
      brand: newCamera.brand?.trim() || 'Shyam Tech',
      rating: Number(newCamera.rating) || 4.5,
      reviews: Number(newCamera.reviews) || 0
    };

    console.log('📤 Final data being sent:', cameraData);

    const response = await adminAPI.updateCamera(editingCamera._id, cameraData);
    
    console.log('✅ Update successful:', response.data);
    
    setCameras(cameras.map(cam => 
      cam._id === editingCamera._id ? response.data.data : cam
    ));
    setShowAddModal(false);
    setEditingCamera(null);
    resetForm();
    loadStats();
    alert('Camera updated successfully!');
    
  } catch (error) {
    console.error('❌ UPDATE ERROR DETAILS:');
    console.error('Error:', error);
    console.error('Response:', error.response);
    console.error('Data:', error.response?.data);
    console.error('Status:', error.response?.status);
    console.error('Headers:', error.response?.headers);
    
    alert('Error updating camera: ' + 
      (error.response?.data?.error || 
       error.response?.data?.message || 
       error.message)
    );
  }
};
  const handleDeleteCamera = async (id) => {
    if (window.confirm('Are you sure you want to delete this camera?')) {
      try {
        await adminAPI.deleteCamera(id)
        setCameras(cameras.filter(camera => camera._id !== id))
        loadStats() // Refresh stats
        alert('Camera deleted successfully!')
      } catch (error) {
        console.error('Error deleting camera:', error)
        alert('Error deleting camera: ' + (error.response?.data?.message || error.message))
      }
    }
  }

  const resetForm = () => {
    setNewCamera({
      name: '',
      price: '',
      originalPrice: '',
      category: 'Dome',
      description: '',
      fullDescription: '',
      features: [''],
      specifications: [{ key: '', value: '' }],
      images: [''],
      inStock: true,
      isFeatured: false,
      stockQuantity: 10,
      warranty: '12 months',
      installation: 'Professional installation included',
      badge: '',
      brand: 'Shyam Tech',
      rating: 4.5,
      reviews: 0
    })
  }

  // Features management
  const addFeature = () => {
    setNewCamera({
      ...newCamera,
      features: [...newCamera.features, '']
    })
  }

  const updateFeature = (index, value) => {
    const updatedFeatures = [...newCamera.features]
    updatedFeatures[index] = value
    setNewCamera({
      ...newCamera,
      features: updatedFeatures
    })
  }

  const removeFeature = (index) => {
    const updatedFeatures = newCamera.features.filter((_, i) => i !== index)
    setNewCamera({
      ...newCamera,
      features: updatedFeatures
    })
  }

  // Specifications management
  const addSpecification = () => {
    setNewCamera({
      ...newCamera,
      specifications: [...newCamera.specifications, { key: '', value: '' }]
    })
  }

  const updateSpecification = (index, field, value) => {
    const updatedSpecs = [...newCamera.specifications]
    updatedSpecs[index][field] = value
    setNewCamera({
      ...newCamera,
      specifications: updatedSpecs
    })
  }

  const removeSpecification = (index) => {
    const updatedSpecs = newCamera.specifications.filter((_, i) => i !== index)
    setNewCamera({
      ...newCamera,
      specifications: updatedSpecs
    })
  }
// Image handling functions
const handleImageUpload = (event) => {
  const files = Array.from(event.target.files).slice(0, 4 - newCamera.images.length)
  
  // Convert files to base64 for preview and upload
  files.forEach(file => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setNewCamera(prev => ({
        ...prev,
        images: [...prev.images, e.target.result]
      }))
    }
    reader.readAsDataURL(file)
  })
}


const removeImage = (index) => {
  const updatedImages = newCamera.images.filter((_, i) => i !== index)
  setNewCamera({
    ...newCamera,
    images: updatedImages
  })
}
  // Image URL management
  const addImageUrl = () => {
    setNewCamera({
      ...newCamera,
      images: [...newCamera.images, '']
    })
  }

  const updateImageUrl = (index, value) => {
    const updatedImages = [...newCamera.images]
    updatedImages[index] = value
    setNewCamera({
      ...newCamera,
      images: updatedImages
    })
  }

  const removeImageUrl = (index) => {
    const updatedImages = newCamera.images.filter((_, i) => i !== index)
    setNewCamera({
      ...newCamera,
      images: updatedImages
    })
  }

  if (loading && activeTab === 'cameras') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading cameras...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div>
              <h1 className="text-3xl font-black text-gray-900">
                Admin <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">Dashboard</span>
              </h1>
              <p className="text-gray-600">Manage your camera inventory</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Camera
            </button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-8">
            {['dashboard', 'cameras', 'users', 'bookings'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-1 font-semibold text-lg border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dashboard Stats */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-2xl">
                  <Camera className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Cameras</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalCameras || 0}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-2xl">
                  <Star className="h-8 w-8 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Featured</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.featuredCameras || 0}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="bg-red-100 p-3 rounded-2xl">
                  <Package className="h-8 w-8 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.outOfStock || 0}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-2xl">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Categories</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.categories?.length || 0}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cameras Management */}
        {activeTab === 'cameras' && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100">
            {/* Search Bar */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search cameras..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && loadCameras()}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={loadCameras}
                    className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Search
                  </button>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      loadCameras();
                    }}
                    className="bg-gray-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-700 transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Cameras Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Camera</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stock</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Featured</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {cameras.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                        No cameras found
                      </td>
                    </tr>
                  ) : (
                    cameras.map(camera => (
                      <tr key={camera._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <img
                              src={camera.images?.[0] || "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=100&h=75&fit=crop"}
                              alt={camera.name}
                              className="h-12 w-16 object-cover rounded-lg"
                            />
                            <div className="ml-4">
                              <div className="font-medium text-gray-900">{camera.name}</div>
                              <div className="text-sm text-gray-500 line-clamp-1">{camera.description}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                            {camera.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-gray-900">₹{camera.price?.toLocaleString()}</div>
                          {camera.originalPrice > camera.price && (
                            <div className="text-sm text-gray-500 line-through">
                              ₹{camera.originalPrice?.toLocaleString()}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            camera.inStock 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {camera.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            camera.isFeatured 
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {camera.isFeatured ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditCamera(camera)}
                              className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteCamera(camera._id)}
                              className="bg-red-600 text-white p-2 rounded-xl hover:bg-red-700 transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Other Tabs Placeholder */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 text-center">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Users Management</h3>
            <p className="text-gray-600">User management features coming soon...</p>
          </div>
        )}

        {activeTab === 'bookings' && (
  <BookingsManagement 
    bookings={bookings}
    bookingStats={bookingStats}
    onUpdateStatus={handleUpdateBookingStatus}
    loading={loading}
  />
)}
      </div>

      {/* Add/Edit Camera Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingCamera ? 'Edit Camera' : 'Add New Camera'}
              </h2>
            </div>

            <div className="p-6 space-y-6">
              {/* Image URLs */}
              {/* Image Upload */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Camera Images (Max 4)
  </label>
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
    {newCamera.images.map((image, index) => (
      <div key={index} className="relative">
        <img
          src={image}
          alt={`Preview ${index + 1}`}
          className="w-full h-24 object-cover rounded-lg border"
        />
        <button
          onClick={() => removeImage(index)}
          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    ))}
    {newCamera.images.length < 4 && (
      <label className="border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-colors h-24">
        <Upload className="h-6 w-6 text-gray-400 mb-1" />
        <span className="text-sm text-gray-500">Add Image</span>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </label>
    )}
  </div>
  <p className="text-sm text-gray-500">Upload up to 4 images (JPEG, PNG, WebP)</p>
</div>

              {/* Rest of the form remains the same as your existing code */}
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Camera Name *
                  </label>
                  <input
                    type="text"
                    value={newCamera.name}
                    onChange={(e) => setNewCamera({...newCamera, name: e.target.value})}
                    placeholder="4K Ultra HD Dome Camera Pro"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={newCamera.category}
                    onChange={(e) => setNewCamera({...newCamera, category: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Dome">Dome Camera</option>
                    <option value="Bullet">Bullet Camera</option>
                    <option value="PTZ">PTZ Camera</option>
                    <option value="WiFi">WiFi Camera</option>
                    <option value="Hidden">Hidden Camera</option>
                    <option value="Outdoor">Outdoor Camera</option>
                    <option value="Kit">Camera Kit</option>
                    <option value="AI">AI Camera</option>
                  </select>
                </div>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Price (₹) *
                  </label>
                  <input
                    type="number"
                    value={newCamera.price}
                    onChange={(e) => setNewCamera({...newCamera, price: e.target.value})}
                    placeholder="12999"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    value={newCamera.originalPrice}
                    onChange={(e) => setNewCamera({...newCamera, originalPrice: e.target.value})}
                    placeholder="15999"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    value={newCamera.stockQuantity}
                    onChange={(e) => setNewCamera({...newCamera, stockQuantity: e.target.value})}
                    placeholder="10"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={newCamera.description}
                  onChange={(e) => setNewCamera({...newCamera, description: e.target.value})}
                  placeholder="Professional grade 4K dome camera with advanced AI features..."
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Full Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Description
                </label>
                <textarea
                  value={newCamera.fullDescription}
                  onChange={(e) => setNewCamera({...newCamera, fullDescription: e.target.value})}
                  placeholder="Detailed description about the camera features and specifications..."
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Features */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Features *
                </label>
                <div className="space-y-2">
                  {newCamera.features.map((feature, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        placeholder="4K Resolution"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      {newCamera.features.length > 1 && (
                        <button
                          onClick={() => removeFeature(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addFeature}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Feature</span>
                  </button>
                </div>
              </div>
              

              {/* Specifications */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specifications
                </label>
                <div className="space-y-2">
                  {newCamera.specifications.map((spec, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={spec.key}
                        onChange={(e) => updateSpecification(index, 'key', e.target.value)}
                        placeholder="Resolution"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={spec.value}
                          onChange={(e) => updateSpecification(index, 'value', e.target.value)}
                          placeholder="4K Ultra HD"
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {newCamera.specifications.length > 1 && (
                          <button
                            onClick={() => removeSpecification(index)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={addSpecification}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Specification</span>
                  </button>
                </div>
              </div>

              {/* Additional Settings */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Badge
                  </label>
                  <select
                    value={newCamera.badge}
                    onChange={(e) => setNewCamera({...newCamera, badge: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">No Badge</option>
                    <option value="BEST SELLER">Best Seller</option>
                    <option value="NEW">New</option>
                    <option value="FEATURED">Featured</option>
                    <option value="DISCOUNT">Discount</option>
                    <option value="PROFESSIONAL">Professional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Warranty
                  </label>
                  <input
                    type="text"
                    value={newCamera.warranty}
                    onChange={(e) => setNewCamera({...newCamera, warranty: e.target.value})}
                    placeholder="12 months"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={newCamera.brand}
                    onChange={(e) => setNewCamera({...newCamera, brand: e.target.value})}
                    placeholder="Shyam Tech"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Toggle Settings */}
              <div className="flex space-x-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={newCamera.inStock}
                    onChange={(e) => setNewCamera({...newCamera, inStock: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">In Stock</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={newCamera.isFeatured}
                    onChange={(e) => setNewCamera({...newCamera, isFeatured: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Featured on Homepage</span>
                </label>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-4">
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setEditingCamera(null)
                  resetForm()
                }}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
  onClick={editingCamera ? handleUpdateCamera : handleAddCamera}
  disabled={!newCamera.name || !newCamera.price || !newCamera.description || newCamera.images.length === 0}
  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
>
  <Save className="h-4 w-4" />
  <span>{editingCamera ? 'Update Camera' : 'Add Camera'}</span>
</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard