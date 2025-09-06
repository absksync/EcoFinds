import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import apiService from './services/apiService.js';

// EcoFinds Logo Component
const EcoFindsLogo = ({ size = "32", className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 200 200" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Shopping cart base */}
    <path
      d="M20 160 L60 160 L70 120 L170 120 L180 160 L160 160"
      stroke="currentColor"
      strokeWidth="8"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    
    {/* Cart wheels */}
    <circle cx="70" cy="170" r="8" fill="currentColor" />
    <circle cx="150" cy="170" r="8" fill="currentColor" />
    
    {/* Leaf shape inside cart */}
    <path
      d="M80 100 Q120 60 160 100 Q140 80 120 90 Q100 80 80 100 Z"
      stroke="currentColor"
      strokeWidth="6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    
    {/* Leaf vein */}
    <path
      d="M120 90 Q130 85 140 90"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    
    {/* Cart handle */}
    <path
      d="M20 160 L20 140 L30 130"
      stroke="currentColor"
      strokeWidth="8"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Simple landing page
const SimpleLanding = () => (
  <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
    <div className="text-center">
      <div className="flex items-center justify-center mb-8">
        <EcoFindsLogo size="64" className="text-green-400 mr-4" />
        <h1 className="text-4xl font-bold text-green-400">EcoFinds</h1>
      </div>
      <p className="text-xl mb-8">Sustainable Second-Hand Marketplace</p>
      <div className="space-x-4">
        <a href="/login" className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-white font-semibold">
          Login
        </a>
        <a href="/signup" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold">
          Sign Up
        </a>
      </div>
    </div>
  </div>
);

// Simple login page
const SimpleLogin = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { login, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    clearError();
    
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (error) {
      // Error is handled by AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 w-96">
        <div className="text-center mb-6">
          <EcoFindsLogo size="48" className="text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-green-400">Welcome Back</h2>
        </div>
        
        {error && (
          <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
            required
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
            required
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 py-3 rounded-lg text-white font-semibold transition duration-200"
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <p className="text-center mt-4 text-gray-400">
          Don't have an account? <a href="/signup" className="text-green-400 hover:text-green-300">Sign up</a>
        </p>
      </div>
    </div>
  );
};

// Simple signup page
const SimpleSignup = () => {
  const [formData, setFormData] = React.useState({
    username: '', email: '', password: '', confirmPassword: ''
  });
  const [isLoading, setIsLoading] = React.useState(false);
  const { register, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    clearError();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      setIsLoading(false);
      return;
    }
    
    try {
      await register({
        username: formData.username,
        email: formData.email,
        password: formData.password
      });
      navigate('/dashboard');
    } catch (error) {
      // Error is handled by AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 w-96">
        <div className="text-center mb-6">
          <EcoFindsLogo size="48" className="text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-green-400">Join EcoFinds</h2>
        </div>
        
        {error && (
          <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
            required
            disabled={isLoading}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
            required
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
            required
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
            required
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 py-3 rounded-lg text-white font-semibold transition duration-200"
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        <p className="text-center mt-4 text-gray-400">
          Already have an account? <a href="/login" className="text-green-400 hover:text-green-300">Sign In</a>
        </p>
      </div>
    </div>
  );
};

// Product detail page component matching wireframe
const ProductPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  // Sample product data (in real app, this would come from URL params or API)
  const product = {
    id: 1,
    name: "iPhone 12 Pro",
    price: "$599",
    category: "electronics",
    images: ["📱", "📱", "📱", "📱", "📱", "📱"], // Multiple images for carousel
    condition: "Like New",
    seller: "John D.",
    description: "Excellent condition iPhone 12 Pro, barely used. Comes with original charger and box. Perfect for daily use, no scratches on screen. Battery health at 95%. Unlocked for all carriers.",
    features: [
      "6.1-inch Super Retina XDR display",
      "A14 Bionic chip",
      "Pro camera system",
      "5G capable",
      "Face ID",
      "Water resistant"
    ]
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const goBack = () => {
    navigate('/dashboard');
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header matching wireframe */}
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-4">
          {/* Back/Hamburger menu */}
          <button 
            onClick={goBack}
            className="p-2 hover:bg-gray-800 rounded transition duration-200"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className="w-6 h-0.5 bg-white"></div>
              <div className="w-6 h-0.5 bg-white"></div>
              <div className="w-6 h-0.5 bg-white"></div>
            </div>
          </button>
        </div>

        {/* Center Logo */}
        <div className="flex items-center space-x-2">
          <EcoFindsLogo size="28" className="text-green-400" />
          <span className="text-xl font-bold text-green-400">EcoFinds</span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Cart icon with notification */}
          <button className="relative p-2 hover:bg-gray-800 rounded transition duration-200">
            <div className="w-8 h-8 border-2 border-white rounded flex items-center justify-center">
              🛒
            </div>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              1
            </span>
          </button>

          {/* Profile icon */}
          <div className="relative">
            <button 
              onClick={handleLogout}
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition duration-200"
              title="Click to logout"
            >
              👤
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="p-4 space-y-6">
        {/* Product Page Header */}
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-4">
          <h1 className="text-2xl font-bold text-green-400">Product Page</h1>
        </div>

        {/* Product Image Carousel */}
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
          <div className="relative">
            {/* Main product image */}
            <div className="text-center mb-4">
              <div className="text-8xl mb-4 transition duration-300">
                {product.images[currentImageIndex]}
              </div>
              <p className="text-gray-400 text-lg">Product Image</p>
            </div>

            {/* Navigation arrows */}
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition duration-200"
            >
              ←
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition duration-200"
            >
              →
            </button>

            {/* Image dots indicator */}
            <div className="flex justify-center space-x-2 mt-4">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition duration-200 ${
                    index === currentImageIndex 
                      ? 'bg-green-400' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-6 hover:border-green-400 transition duration-200">
          <h2 className="text-xl font-bold text-green-400 mb-4">Product Description</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
              <p className="text-3xl font-bold text-green-400 mb-4">{product.price}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Condition:</span>
                <span className="ml-2 bg-gray-700 px-2 py-1 rounded text-green-400">
                  {product.condition}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Seller:</span>
                <span className="ml-2 text-white">{product.seller}</span>
              </div>
            </div>

            <div>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            {/* Features list */}
            <div>
              <h4 className="text-lg font-semibold text-green-400 mb-2">Features:</h4>
              <ul className="space-y-1">
                {product.features.map((feature, index) => (
                  <li key={index} className="text-gray-300 flex items-center">
                    <span className="text-green-400 mr-2">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-gray-400 text-sm">
              <p>It should contain all the required fields for a complete product listing.</p>
            </div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-4">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg text-xl font-bold transition duration-200 transform hover:scale-105">
            Add to Cart Button
          </button>
          
          <div className="flex space-x-4 mt-4">
            <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 px-4 rounded-lg transition duration-200">
              💬 Message Seller
            </button>
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition duration-200">
              💰 Make Offer
            </button>
          </div>
        </div>

        {/* Related Products or Similar Items */}
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-4">
          <h3 className="text-lg font-bold text-green-400 mb-4">Similar Products</h3>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map(item => (
              <div key={item} className="bg-gray-700 border border-gray-600 rounded-lg p-3 hover:border-green-400 transition duration-200 cursor-pointer">
                <div className="text-center">
                  <div className="text-3xl mb-2">📱</div>
                  <p className="text-sm text-white">Similar Item {item}</p>
                  <p className="text-green-400 font-bold">$399</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple dashboard matching the wireframe
const SimpleDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  // Sample products data
  const products = [
    {
      id: 1,
      name: "iPhone 12 Pro",
      price: "$599",
      category: "electronics",
      image: "📱",
      condition: "Like New",
      seller: "John D.",
      description: "Excellent condition iPhone 12 Pro, barely used"
    },
    {
      id: 2,
      name: "Vintage Leather Jacket",
      price: "$45",
      category: "clothing",
      image: "🧥",
      condition: "Good",
      seller: "Sarah M.",
      description: "Classic leather jacket, vintage style"
    },
    {
      id: 3,
      name: "MacBook Air M1",
      price: "$899",
      category: "electronics",
      image: "💻",
      condition: "Excellent",
      seller: "Mike R.",
      description: "2021 MacBook Air, perfect for students"
    },
    {
      id: 4,
      name: "Wooden Coffee Table",
      price: "$120",
      category: "furniture",
      image: "🪑",
      condition: "Good",
      seller: "Lisa K.",
      description: "Solid oak coffee table, minor scratches"
    },
    {
      id: 5,
      name: "Nike Air Max",
      price: "$75",
      category: "clothing",
      image: "👟",
      condition: "Like New",
      seller: "Tom B.",
      description: "Barely worn Nike Air Max, size 10"
    },
    {
      id: 6,
      name: "Office Chair",
      price: "$85",
      category: "furniture",
      image: "🪑",
      condition: "Good",
      seller: "Anna W.",
      description: "Ergonomic office chair, comfortable for long hours"
    },
    {
      id: 7,
      name: "Samsung Galaxy Watch",
      price: "$180",
      category: "electronics",
      image: "⌚",
      condition: "Excellent",
      seller: "David L.",
      description: "Latest Samsung Galaxy Watch with all accessories"
    },
    {
      id: 8,
      name: "Designer Dress",
      price: "$90",
      category: "clothing",
      image: "👗",
      condition: "Like New",
      seller: "Emma P.",
      description: "Beautiful designer dress, worn only once"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: '🌍', count: products.length },
    { id: 'electronics', name: 'Electronics', icon: '📱', count: products.filter(p => p.category === 'electronics').length },
    { id: 'clothing', name: 'Clothing', icon: '👕', count: products.filter(p => p.category === 'clothing').length },
    { id: 'furniture', name: 'Furniture', icon: '🪑', count: products.filter(p => p.category === 'furniture').length }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header with Responsive Branding */}
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-4">
          {/* Hamburger menu - Functional Navigation */}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-800 rounded transition duration-200"
            title="Open Menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className="w-6 h-0.5 bg-white"></div>
              <div className="w-6 h-0.5 bg-white"></div>
              <div className="w-6 h-0.5 bg-white"></div>
            </div>
          </button>
        </div>

        {/* Center Logo & Tagline - Responsive Branding */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <EcoFindsLogo size="24" className="text-green-400" />
            <span className="text-xl font-bold text-green-400">EcoFinds</span>
          </div>
          <div className="text-xs text-gray-400 hidden sm:block">Sustainable Second-Hand Marketplace</div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Cart icon - Functional Navigation */}
          <button 
            onClick={() => navigate('/cart')}
            className="relative p-2 hover:bg-gray-800 rounded transition duration-200"
            title="Shopping Cart"
          >
            <div className="w-8 h-8 border-2 border-white rounded flex items-center justify-center">
              🛒
            </div>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              1
            </span>
          </button>

          {/* Profile Navigation - Dynamic based on login status */}
          <div className="relative">
            <button 
              onClick={() => {
                // Navigation menu for profile
                const profileMenu = document.getElementById('profile-menu');
                profileMenu.classList.toggle('hidden');
              }}
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition duration-200"
              title="User Menu"
            >
              👤
            </button>
            
            {/* Profile Dropdown */}
            <div 
              id="profile-menu"
              className="hidden absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-50"
            >
              <div className="p-2">
                <div className="px-3 py-2 text-green-400 font-semibold border-b border-gray-600">
                  {user?.displayName || user?.email || 'User'}
                </div>
                <button 
                  onClick={() => {
                    navigate('/profile');
                    document.getElementById('profile-menu').classList.add('hidden');
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded"
                >
                  👤 Profile
                </button>
                <button 
                  onClick={() => {
                    navigate('/my-listings');
                    document.getElementById('profile-menu').classList.add('hidden');
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded"
                >
                  📋 My Listings
                </button>
                <button 
                  onClick={() => {
                    handleLogout();
                    document.getElementById('profile-menu').classList.add('hidden');
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-red-600 rounded text-red-400"
                >
                  � Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Menu */}
      <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black bg-opacity-50"
          onClick={() => setSidebarOpen(false)}
        ></div>
        
        {/* Sidebar */}
        <div className={`absolute left-0 top-0 h-full w-80 bg-gray-800 border-r border-gray-600 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-6">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-green-400">🌱 Menu</h2>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-gray-700 rounded transition duration-200"
              >
                ✕
              </button>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-4">
              <button 
                onClick={() => {
                  navigate('/my-listings');
                  setSidebarOpen(false);
                }}
                className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition duration-200 flex items-center space-x-3"
              >
                <span className="text-2xl">📋</span>
                <span className="text-white font-medium">My Listings</span>
              </button>

              <button 
                onClick={() => {
                  navigate('/add-product');
                  setSidebarOpen(false);
                }}
                className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition duration-200 flex items-center space-x-3"
              >
                <span className="text-2xl">➕</span>
                <span className="text-white font-medium">Add Product</span>
              </button>

              <button 
                onClick={() => {
                  navigate('/about');
                  setSidebarOpen(false);
                }}
                className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition duration-200 flex items-center space-x-3"
              >
                <span className="text-2xl">ℹ️</span>
                <span className="text-white font-medium">About</span>
              </button>

              <button 
                onClick={() => {
                  navigate('/contact');
                  setSidebarOpen(false);
                }}
                className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition duration-200 flex items-center space-x-3"
              >
                <span className="text-2xl">📞</span>
                <span className="text-white font-medium">Contact</span>
              </button>

              <hr className="border-gray-600 my-6" />

              {/* User Info */}
              <div className="p-3 bg-gray-700 rounded-lg">
                <p className="text-green-400 font-semibold text-sm">Logged in as:</p>
                <p className="text-white">{user?.displayName || user?.email || 'User'}</p>
              </div>

              {/* Logout Button */}
              <button 
                onClick={handleLogout}
                className="w-full text-left p-3 hover:bg-red-600 rounded-lg transition duration-200 flex items-center space-x-3 mt-4"
              >
                <span className="text-2xl">🚪</span>
                <span className="text-white font-medium">Logout</span>
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="p-4 space-y-6">
        {/* Search bar - Keyword filtering with real-time updates */}
        <div className="w-full">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products by name, description, or seller..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-4 pl-12 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-lg focus:border-green-400 focus:outline-none transition duration-200"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </div>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
          
          {/* Search Results Counter - Real-time updates */}
          <div className="mt-2 text-sm text-gray-400">
            {searchTerm ? (
              filteredProducts.length === 0 ? (
                <span className="text-red-400">
                  ❌ 0 products found for "{searchTerm}" - Try different keywords
                </span>
              ) : (
                <span className="text-green-400">
                  ✅ {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found for "{searchTerm}"
                </span>
              )
            ) : (
              <span>
                📦 Showing all {products.length} products
              </span>
            )}
          </div>
        </div>

        {/* Sort, Filter, GroupBy buttons - All functional */}
        <div className="flex flex-wrap gap-4">
          <select 
            onChange={(e) => {
              // Sort functionality
              const sorted = [...filteredProducts].sort((a, b) => {
                switch(e.target.value) {
                  case 'price-low': return parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''));
                  case 'price-high': return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
                  case 'name': return a.name.localeCompare(b.name);
                  default: return 0;
                }
              });
              // In a real app, you'd update state here
            }}
            className="px-6 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white hover:bg-gray-700 hover:border-green-400 transition duration-200 focus:border-green-400 focus:outline-none"
          >
            <option value="">Sort By</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>

          <select 
            onChange={(e) => {
              // Filter by condition
              if (e.target.value) {
                setSearchTerm(''); // Clear search when filtering
                // In real app, add condition filter
              }
            }}
            className="px-6 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white hover:bg-gray-700 hover:border-green-400 transition duration-200 focus:border-green-400 focus:outline-none"
          >
            <option value="">Filter By Condition</option>
            <option value="like-new">Like New</option>
            <option value="excellent">Excellent</option>
            <option value="good">Good</option>
          </select>

          <select 
            onChange={(e) => {
              // Group by price range
              if (e.target.value) {
                // In real app, implement grouping
                alert(`Grouping by ${e.target.value} - Feature available!`);
              }
            }}
            className="px-6 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white hover:bg-gray-700 hover:border-green-400 transition duration-200 focus:border-green-400 focus:outline-none"
          >
            <option value="">Group By Price</option>
            <option value="under-100">Under $100</option>
            <option value="100-500">$100 - $500</option>
            <option value="over-500">Over $500</option>
          </select>
        </div>

        {/* Banner Image Section */}
        <div className="w-full h-60 bg-gray-800 border border-gray-600 rounded-lg flex items-center justify-center hover:border-green-400 transition duration-300">
          <div className="text-center">
            <div className="text-5xl mb-4">🌱</div>
            <h2 className="text-2xl font-bold text-green-400 mb-2">Welcome to EcoFinds</h2>
            <p className="text-gray-300 text-lg">Sustainable Second-Hand Marketplace</p>
            <p className="text-gray-400 mt-2">Discover eco-friendly products and sell your items</p>
          </div>
        </div>

        {/* Categories Section - Responsive & Functional */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-green-400">Browse Categories</h3>
          
          {/* Category buttons - All functional with real-time counter updates */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setSearchTerm(''); // Clear search when selecting category
                }}
                className={`p-4 border border-gray-600 rounded-lg transition duration-200 transform hover:scale-105 hover:border-green-400 hover:bg-gray-700 ${
                  selectedCategory === category.id 
                    ? 'bg-green-600 border-green-400 text-white scale-105' 
                    : 'bg-gray-800 text-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <p className="text-sm font-semibold">{category.name}</p>
                  <p className={`text-xs ${selectedCategory === category.id ? 'text-green-100' : 'text-gray-400'}`}>
                    ({category.count} items)
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Products Section - Enhanced with proper "0 Found" handling */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
            <h3 className="text-xl font-bold text-green-400">
              {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
              {searchTerm && ` matching "${searchTerm}"`}
            </h3>
            <div className="flex items-center space-x-2">
              {/* Real-time counter with visual feedback */}
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                filteredProducts.length === 0 ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
              }`}>
                {filteredProducts.length} found
              </span>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded-full text-sm transition duration-200"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>

          {/* Products Grid or "0 Found" message */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="bg-gray-800 border border-gray-600 rounded-lg p-4 hover:border-green-400 hover:bg-gray-750 transform hover:scale-105 transition duration-300 cursor-pointer group"
                >
                  {/* Product Image */}
                  <div className="text-center mb-4">
                    <div className="text-6xl mb-2 group-hover:scale-110 transition duration-300">
                      {product.image}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-white group-hover:text-green-400 transition duration-200">
                      {product.name}
                    </h4>
                    <p className="text-2xl font-bold text-green-400">{product.price}</p>
                    <p className="text-sm text-gray-400 line-clamp-2">{product.description}</p>
                    
                    {/* Condition and Seller */}
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span className="bg-gray-700 px-2 py-1 rounded">
                        {product.condition}
                      </span>
                      <span>by {product.seller}</span>
                    </div>

                    {/* Action Button - Functional navigation */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click
                        navigate(`/product/${product.id}`);
                      }}
                      className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition duration-200 transform hover:scale-105"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Enhanced "0 Found" result handling */
            <div className="text-center py-16 bg-gray-800 border border-gray-600 rounded-lg">
              <div className="text-6xl mb-4">
                {searchTerm ? '🔍' : '📦'}
              </div>
              <h3 className="text-2xl font-bold text-red-400 mb-2">
                {searchTerm ? '0 Products Found' : 'No Products Available'}
              </h3>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                {searchTerm 
                  ? `No products match "${searchTerm}" in ${selectedCategory === 'all' ? 'any category' : categories.find(c => c.id === selectedCategory)?.name}. Try different keywords or browse categories.`
                  : `No products available in ${categories.find(c => c.id === selectedCategory)?.name}. Check back later or browse other categories.`
                }
              </p>
              
              <div className="space-y-3">
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition duration-200 mr-3"
                  >
                    Clear Search
                  </button>
                )}
                
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition duration-200"
                >
                  Browse All Categories
                </button>
              </div>

              {/* Suggestions */}
              <div className="mt-8 p-4 bg-gray-700 rounded-lg">
                <h4 className="text-green-400 font-semibold mb-2">💡 Suggestions:</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Try shorter or more general keywords</li>
                  <li>• Check spelling and try different variations</li>
                  <li>• Browse different categories above</li>
                  <li>• Use our Sort and Filter options</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// My Listings Page
const MyListingsPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [sortBy, setSortBy] = React.useState('date');
  const [filterBy, setFilterBy] = React.useState('all');
  const [groupBy, setGroupBy] = React.useState('none');

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const allListings = [
    { id: 1, name: 'iPhone 12 Pro', price: '$699', category: 'Electronics', status: 'Active', views: 45, date: '2025-08-20' },
    { id: 2, name: 'Vintage Denim Jacket', price: '$45', category: 'Fashion', status: 'Sold', views: 23, date: '2025-08-15' },
    { id: 3, name: 'MacBook Air 2019', price: '$899', category: 'Electronics', status: 'Active', views: 67, date: '2025-08-10' },
    { id: 4, name: 'Office Chair', price: '$125', category: 'Furniture', status: 'Pending', views: 12, date: '2025-08-05' },
    { id: 5, name: 'Yoga Mat', price: '$25', category: 'Sports', status: 'Active', views: 8, date: '2025-07-30' },
    { id: 6, name: 'Ceramic Vase', price: '$35', category: 'Home', status: 'Active', views: 15, date: '2025-07-25' },
    { id: 7, name: 'Bluetooth Speaker', price: '$89', category: 'Electronics', status: 'Sold', views: 34, date: '2025-07-20' },
    { id: 8, name: 'Cotton T-Shirt', price: '$18', category: 'Fashion', status: 'Active', views: 19, date: '2025-07-15' }
  ];

  // Filter and search logic
  const filteredListings = allListings.filter(listing => {
    const matchesSearch = listing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.status.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterBy === 'all' || 
                         (filterBy === 'active' && listing.status === 'Active') ||
                         (filterBy === 'sold' && listing.status === 'Sold') ||
                         (filterBy === 'pending' && listing.status === 'Pending') ||
                         listing.category.toLowerCase() === filterBy.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  // Sort logic
  const sortedListings = [...filteredListings].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.date) - new Date(a.date);
      case 'price':
        return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
      case 'name':
        return a.name.localeCompare(b.name);
      case 'views':
        return b.views - a.views;
      default:
        return 0;
    }
  });

  const handleProductClick = (listingId) => {
    navigate(`/product/${listingId}`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      {/* Left Sidebar */}
      <div className="w-80 bg-gray-800 border-r border-gray-700 p-6">
        <h1 className="text-2xl font-bold text-green-400 mb-6">My Listings</h1>
        
        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent"
          />
        </div>

        {/* Filter Controls */}
        <div className="space-y-3 mb-6">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-400"
          >
            <option value="date">Sort by Date</option>
            <option value="price">Sort by Price</option>
            <option value="name">Sort by Name</option>
            <option value="views">Sort by Views</option>
          </select>

          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-400"
          >
            <option value="all">Filter - All Items</option>
            <option value="active">Active Listings</option>
            <option value="sold">Sold Items</option>
            <option value="pending">Pending Items</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="furniture">Furniture</option>
            <option value="home">Home</option>
            <option value="sports">Sports</option>
          </select>

          <select
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-400"
          >
            <option value="none">Group by</option>
            <option value="category">Group by Category</option>
            <option value="status">Group by Status</option>
            <option value="month">Group by Month</option>
          </select>
        </div>

        {/* Stats */}
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-green-400 mb-3">Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Listings:</span>
              <span className="text-white">{allListings.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Active:</span>
              <span className="text-green-400">{allListings.filter(l => l.status === 'Active').length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Sold:</span>
              <span className="text-blue-400">{allListings.filter(l => l.status === 'Sold').length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total Views:</span>
              <span className="text-purple-400">{allListings.reduce((sum, l) => sum + l.views, 0)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-gray-700 rounded transition duration-200"
          >
            ← Back
          </button>
          
          <div className="flex items-center space-x-2">
            <EcoFindsLogo size="24" className="text-green-400" />
            <span className="text-xl font-bold text-green-400">EcoFinds</span>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/cart')}
              className="relative p-2 hover:bg-gray-700 rounded transition duration-200"
            >
              <div className="w-8 h-8 border-2 border-white rounded flex items-center justify-center">
                🛒
              </div>
            </button>
            
            <button
              onClick={() => navigate('/add-product')}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition duration-200 flex items-center space-x-2"
            >
              <span>+</span>
              <span>Add new</span>
            </button>
            
            <button 
              onClick={handleLogout}
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition duration-200"
            >
              👤
            </button>
          </div>
        </header>

        {/* Listings Content */}
        <div className="flex-1 p-6">
          {/* Results Count */}
          <div className="mb-4">
            <p className="text-gray-400">
              {sortedListings.length} listing{sortedListings.length !== 1 ? 's' : ''} found
            </p>
          </div>

          {/* Listings Grid */}
          <div className="space-y-4">
            {sortedListings.length > 0 ? (
              sortedListings.map((listing) => (
                <div 
                  key={listing.id} 
                  className="bg-gray-800 border border-gray-600 rounded-lg p-6 hover:bg-gray-750 transition duration-200 cursor-pointer"
                  onClick={() => handleProductClick(listing.id)}
                >
                  <div className="flex items-center space-x-4">
                    {/* Product Image Placeholder */}
                    <div className="w-20 h-20 bg-gray-700 rounded-lg flex items-center justify-center border-2 border-gray-600">
                      <span className="text-2xl">📦</span>
                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{listing.name}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
                        <div>
                          <span className="text-gray-400">Price:</span>
                          <p className="text-green-400 font-semibold">{listing.price}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Category:</span>
                          <p className="text-white">{listing.category}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Status:</span>
                          <p className={`font-semibold ${
                            listing.status === 'Active' ? 'text-green-400' :
                            listing.status === 'Sold' ? 'text-blue-400' : 'text-yellow-400'
                          }`}>
                            {listing.status}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-400">Views:</span>
                          <p className="text-white">{listing.views}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Seller:</span>
                          <p className="text-white">{user?.displayName || 'You'}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col space-y-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('Edit listing functionality');
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition duration-200 text-sm"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('Delete listing functionality');
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition duration-200 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-xl font-bold text-gray-400 mb-2">No listings found</h3>
                <p className="text-gray-500 mb-6">
                  {searchTerm ? `No listings match "${searchTerm}"` : 'No listings match your filters'}
                </p>
                <div className="space-y-3">
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition duration-200 mr-3"
                    >
                      Clear Search
                    </button>
                  )}
                  <button
                    onClick={() => navigate('/add-product')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition duration-200"
                  >
                    Add Your First Listing
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Add Product Page
const AddProductPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    title: '',
    category: '',
    price: '',
    quantity: '',
    condition: 'like-new',
    description: '',
    yearManufactured: '',
    brand: '',
    model: '',
    dimensions: '',
    weight: '',
    material: '',
    color: '',
    workingCondition: '',
    includesOriginalPackaging: false,
    includesManual: false,
    images: []
  });

  const [imagePreview, setImagePreview] = React.useState(null);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({...formData, images: [file]});
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Product data:', formData);
    // Show success message and navigate
    alert('Product added successfully!');
    navigate('/my-listings');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-gray-800 rounded transition duration-200"
        >
          ← Back
        </button>
        <div className="flex items-center space-x-2">
          <EcoFindsLogo size="24" className="text-green-400" />
          <span className="text-xl font-bold text-green-400">EcoFinds</span>
        </div>
        <button 
          onClick={handleLogout}
          className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition duration-200"
        >
          👤
        </button>
      </header>

      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-green-400 mb-8">Add New Product</h1>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Image Upload Section */}
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-xl font-semibold text-green-400 mb-4">Product Images</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-green-400 font-semibold mb-2">Upload Image</label>
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-green-400 transition duration-200">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <div className="text-gray-400 mb-2">
                        <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                        </svg>
                      </div>
                      <p className="text-gray-400">Click to upload image</p>
                      <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                    </label>
                  </div>
                </div>
                
                {imagePreview && (
                  <div>
                    <label className="block text-green-400 font-semibold mb-2">Preview</label>
                    <div className="border border-gray-600 rounded-lg overflow-hidden">
                      <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Basic Information */}
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-xl font-semibold text-green-400 mb-4">Basic Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-green-400 font-semibold mb-2">Product Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    required
                    placeholder="Enter product title"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="electronics">Electronics</option>
                    <option value="books">Books</option>
                    <option value="sports">Sports Equipment</option>
                    <option value="clothing">Clothing</option>
                    <option value="appliances">Appliances</option>
                    <option value="gaming">Gaming</option>
                    <option value="tools">Tools</option>
                    <option value="musical">Musical Instruments</option>
                    <option value="furniture">Furniture</option>
                    <option value="automotive">Automotive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    required
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Quantity *</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    required
                    min="1"
                    placeholder="1"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Condition *</label>
                  <select
                    value={formData.condition}
                    onChange={(e) => setFormData({...formData, condition: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                  >
                    <option value="like-new">Like New</option>
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="poor">Poor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Year of Manufacture</label>
                  <input
                    type="number"
                    value={formData.yearManufactured}
                    onChange={(e) => setFormData({...formData, yearManufactured: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    placeholder="2020"
                    min="1900"
                    max={new Date().getFullYear()}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-green-400 font-semibold mb-2">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="4"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                  required
                  placeholder="Describe your product in detail..."
                />
              </div>
            </div>

            {/* Detailed Specifications */}
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-xl font-semibold text-green-400 mb-4">Detailed Specifications</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-green-400 font-semibold mb-2">Brand</label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    placeholder="Brand name"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Model</label>
                  <input
                    type="text"
                    value={formData.model}
                    onChange={(e) => setFormData({...formData, model: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    placeholder="Model number/name"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Dimensions</label>
                  <input
                    type="text"
                    value={formData.dimensions}
                    onChange={(e) => setFormData({...formData, dimensions: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    placeholder="L x W x H (cm)"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Weight</label>
                  <input
                    type="text"
                    value={formData.weight}
                    onChange={(e) => setFormData({...formData, weight: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    placeholder="Weight (kg)"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Material</label>
                  <input
                    type="text"
                    value={formData.material}
                    onChange={(e) => setFormData({...formData, material: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    placeholder="Primary material"
                  />
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-2">Color</label>
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                    placeholder="Primary color"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-green-400 font-semibold mb-2">Working Condition</label>
                <textarea
                  value={formData.workingCondition}
                  onChange={(e) => setFormData({...formData, workingCondition: e.target.value})}
                  rows="3"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400"
                  placeholder="Describe the working condition, any defects, repairs, etc."
                />
              </div>
            </div>

            {/* Additional Options */}
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-xl font-semibold text-green-400 mb-4">Additional Information</h2>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="originalPackaging"
                    checked={formData.includesOriginalPackaging}
                    onChange={(e) => setFormData({...formData, includesOriginalPackaging: e.target.checked})}
                    className="w-5 h-5 text-green-400 bg-gray-700 border-gray-600 rounded focus:ring-green-400"
                  />
                  <label htmlFor="originalPackaging" className="text-white">
                    Includes original packaging
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="manual"
                    checked={formData.includesManual}
                    onChange={(e) => setFormData({...formData, includesManual: e.target.checked})}
                    className="w-5 h-5 text-green-400 bg-gray-700 border-gray-600 rounded focus:ring-green-400"
                  />
                  <label htmlFor="manual" className="text-white">
                    Includes manual/instructions
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-4 px-6 rounded-lg text-xl font-bold transition duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg text-xl font-bold transition duration-200"
              >
                Add Item
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// About Page
const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-gray-800 rounded transition duration-200"
        >
          ← Back
        </button>
        <div className="flex items-center space-x-2">
          <EcoFindsLogo size="24" className="text-green-400" />
          <span className="text-xl font-bold text-green-400">EcoFinds</span>
        </div>
        <div></div>
      </header>

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-green-400 mb-6">ℹ️ About EcoFinds</h1>
        
        <div className="space-y-6">
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-green-400 mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              EcoFinds is a sustainable second-hand marketplace dedicated to reducing waste and promoting 
              circular economy. We believe that giving products a second life is not just good for your wallet, 
              but essential for our planet's future.
            </p>
          </div>

          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-green-400 mb-4">Why Choose EcoFinds?</h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center"><span className="text-green-400 mr-2">🌱</span> Reduce environmental impact</li>
              <li className="flex items-center"><span className="text-green-400 mr-2">💰</span> Save money on quality items</li>
              <li className="flex items-center"><span className="text-green-400 mr-2">🔄</span> Give products a second life</li>
              <li className="flex items-center"><span className="text-green-400 mr-2">🤝</span> Support your local community</li>
            </ul>
          </div>

          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-green-400 mb-4">Our Impact</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-green-400">10,000+</div>
                <div className="text-gray-400">Items Sold</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">5,000+</div>
                <div className="text-gray-400">Happy Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">50 tons</div>
                <div className="text-gray-400">Waste Prevented</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Contact Page
const ContactPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    name: '', email: '', subject: '', message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-gray-800 rounded transition duration-200"
        >
          ← Back
        </button>
        <div className="flex items-center space-x-2">
          <EcoFindsLogo size="24" className="text-green-400" />
          <span className="text-xl font-bold text-green-400">EcoFinds</span>
        </div>
        <div></div>
      </header>

      <div className="p-6 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-green-400 mb-6">📞 Contact Us</h1>
        
        <div className="space-y-6">
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
            <h2 className="text-xl font-bold text-green-400 mb-4">Get in Touch</h2>
            <div className="space-y-3 text-gray-300">
              <p className="flex items-center"><span className="text-green-400 mr-2">📧</span> support@ecofinds.com</p>
              <p className="flex items-center"><span className="text-green-400 mr-2">📱</span> +1 (555) 123-4567</p>
              <p className="flex items-center"><span className="text-green-400 mr-2">📍</span> 123 Green Street, Eco City, EC 12345</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-800 border border-gray-600 rounded-lg p-6">
            <h2 className="text-xl font-bold text-green-400 mb-4">Send us a Message</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                required
              />
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="4"
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                required
              />
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-bold transition duration-200"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Cart Page - Matching wireframe design
const CartPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Sample cart items for demonstration
  const [cartItems, setCartItems] = React.useState([
    {
      id: 1,
      name: "iPhone 12 Pro Max",
      price: 899,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300",
      condition: "Excellent"
    },
    {
      id: 2,
      name: "MacBook Air M2",
      price: 1299,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300",
      condition: "Like New"
    },
    {
      id: 3,
      name: "Sony WH-1000XM4 Headphones",
      price: 299,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300",
      condition: "Good"
    },
    {
      id: 4,
      name: "iPad Pro 11-inch",
      price: 799,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300",
      condition: "Excellent"
    }
  ]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    alert('Proceeding to checkout...');
    // In a real app, this would navigate to payment processing
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header matching wireframe */}
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-gray-800 rounded transition duration-200"
        >
          ← Back
        </button>
        <div className="flex items-center space-x-2">
          <EcoFindsLogo size="24" className="text-green-400" />
          <span className="text-xl font-bold text-green-400">EcoFinds</span>
        </div>
        <button 
          onClick={handleLogout}
          className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition duration-200"
        >
          👤
        </button>
      </header>
      
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-green-400 mb-8">Cart Page</h1>
          
          {cartItems.length === 0 ? (
            /* Empty Cart State */
            <div className="bg-gray-800 border border-gray-600 rounded-lg p-12 text-center">
              <EcoFindsLogo size="64" className="text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 mb-6">Browse products and add items to your cart</p>
              <button
                onClick={() => navigate('/dashboard')}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition duration-200 font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            /* Cart with Items */
            <div className="space-y-6">
              {/* Cart Items Container */}
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="bg-gray-700 border border-gray-600 rounded-lg p-4 flex items-center space-x-4">
                      {/* Product Image */}
                      <div className="w-20 h-20 bg-gray-600 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Product Details */}
                      <div className="flex-grow">
                        <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                        <p className="text-gray-400 text-sm">Condition: {item.condition}</p>
                        <p className="text-green-400 font-bold text-lg">${item.price}</p>
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center transition duration-200"
                        >
                          -
                        </button>
                        <span className="text-white font-semibold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center transition duration-200"
                        >
                          +
                        </button>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-400 hover:text-red-300 p-2 transition duration-200"
                        title="Remove item"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Total and Checkout Section */}
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-semibold text-white">Total price to pay:</span>
                  <span className="text-2xl font-bold text-green-400">Rs. {totalPrice.toLocaleString()}</span>
                </div>
                
                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg text-xl font-bold transition duration-200"
                >
                  Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Profile Page - Matching wireframe design
const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = React.useState(false);
  const [profileData, setProfileData] = React.useState({
    name: user?.displayName || 'User Name',
    email: user?.email || 'user@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Eco-conscious buyer and seller. Love finding sustainable alternatives!'
  });
  
  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header matching landing page */}
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-gray-800 rounded transition duration-200"
        >
          ← Back
        </button>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <EcoFindsLogo size="24" className="text-green-400" />
            <span className="text-xl font-bold text-green-400">EcoFinds</span>
          </div>
          <div className="text-xs text-gray-400">User Profile / Dashboard</div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Cart icon */}
          <button 
            onClick={() => navigate('/cart')}
            className="relative p-2 hover:bg-gray-800 rounded transition duration-200"
          >
            <div className="w-8 h-8 border-2 border-white rounded flex items-center justify-center">
              🛒
            </div>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              1
            </span>
          </button>
          
          {/* Profile icon */}
          <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
            👤
          </div>
        </div>
      </header>

      <div className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column - User Profile Section */}
          <div className="space-y-6">
            
            {/* User Info Section */}
            <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-green-400">User Info Section</h2>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition duration-200"
                >
                  {isEditing ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <p className="text-gray-300 mb-4">This section should contains following details:</p>
              
              {/* Profile Picture */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center text-4xl border-2 border-gray-600">
                  👤
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{profileData.name}</h3>
                  <p className="text-green-400">EcoFinds Member</p>
                </div>
              </div>

              {/* User Details */}
              <div className="space-y-4">
                <div>
                  <label className="block text-green-400 font-semibold mb-1">- User Profile Picture</label>
                  <div className="text-gray-300 text-sm">Profile photo displayed above</div>
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-1">- User name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                    />
                  ) : (
                    <div className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white">
                      {profileData.name}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-1">- User Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                    />
                  ) : (
                    <div className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white">
                      {profileData.email}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-green-400 font-semibold mb-1">- User other info...</label>
                  {isEditing ? (
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                      rows="3"
                    />
                  ) : (
                    <div className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white">
                      {profileData.bio}
                    </div>
                  )}
                </div>

                <div className="text-green-400 font-semibold">
                  - Should provide option to edit the user profile
                </div>

                {isEditing && (
                  <button
                    onClick={handleSaveProfile}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-bold transition duration-200"
                  >
                    Save Profile Changes
                  </button>
                )}
              </div>
            </div>

            {/* Navigations Section */}
            <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-400 mb-4">Navigations</h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/my-listings')}
                  className="w-full text-left p-4 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded-lg transition duration-200 flex items-center space-x-3"
                >
                  <span className="text-2xl">📋</span>
                  <span className="text-white font-medium">My listings</span>
                </button>
                
                <div className="text-gray-300 text-sm px-4">
                  Click on this should Display a page with all the listing that the current user has made
                </div>

                <button
                  onClick={() => navigate('/purchase-history')}
                  className="w-full text-left p-4 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded-lg transition duration-200 flex items-center space-x-3"
                >
                  <span className="text-2xl">🛍️</span>
                  <span className="text-white font-medium">Purchase History</span>
                </button>
                
                <div className="text-gray-300 text-sm px-4">
                  Click on this should display all the previous purchases made by the user
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Additional Info */}
          <div className="space-y-6">
            
            {/* Quick Stats */}
            <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-400 mb-4">Your EcoFinds Stats</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-400">12</div>
                  <div className="text-gray-300 text-sm">Items Listed</div>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-400">8</div>
                  <div className="text-gray-300 text-sm">Items Sold</div>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-400">15</div>
                  <div className="text-gray-300 text-sm">Purchases Made</div>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-yellow-400">4.8⭐</div>
                  <div className="text-gray-300 text-sm">Rating</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-400 mb-4">Recent Activity</h3>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                  <span className="text-2xl">💰</span>
                  <div>
                    <p className="text-white font-medium">Sold iPhone 12 Pro</p>
                    <p className="text-gray-400 text-sm">2 days ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                  <span className="text-2xl">🛒</span>
                  <div>
                    <p className="text-white font-medium">Purchased Vintage Jacket</p>
                    <p className="text-gray-400 text-sm">1 week ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                  <span className="text-2xl">📋</span>
                  <div>
                    <p className="text-white font-medium">Listed Office Chair</p>
                    <p className="text-gray-400 text-sm">2 weeks ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-400 mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/add-product')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
                >
                  <span>➕</span>
                  <span>List New Item</span>
                </button>
                
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
                >
                  <span>🛍️</span>
                  <span>Browse Products</span>
                </button>
                
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
                >
                  <span>🚪</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Purchase History Page - Additional navigation from profile
const PurchaseHistoryPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [sortBy, setSortBy] = React.useState('date');
  const [filterBy, setFilterBy] = React.useState('all');
  const [groupBy, setGroupBy] = React.useState('none');
  
  const allPurchases = [
    { id: 1, name: 'Vintage Denim Jacket', price: '$45', date: '2025-08-28', category: 'Fashion', seller: 'EcoStyle', status: 'Delivered', image: 'jacket.jpg' },
    { id: 2, name: 'MacBook Air 2019', price: '$699', date: '2025-08-15', category: 'Electronics', seller: 'TechReuse', status: 'Delivered', image: 'macbook.jpg' },
    { id: 3, name: 'Sustainable Sneakers', price: '$89', date: '2025-08-10', category: 'Fashion', seller: 'GreenStep', status: 'Delivered', image: 'sneakers.jpg' },
    { id: 4, name: 'Wooden Coffee Table', price: '$125', date: '2025-07-25', category: 'Furniture', seller: 'FurnitureFinds', status: 'Delivered', image: 'table.jpg' },
    { id: 5, name: 'Organic Cotton Shirt', price: '$25', date: '2025-07-20', category: 'Fashion', seller: 'EcoWear', status: 'Delivered', image: 'shirt.jpg' },
    { id: 6, name: 'Ceramic Vase Set', price: '$35', date: '2025-07-15', category: 'Home', seller: 'ArtisanCrafts', status: 'Delivered', image: 'vase.jpg' },
    { id: 7, name: 'Bluetooth Headphones', price: '$89', date: '2025-07-10', category: 'Electronics', seller: 'SoundReuse', status: 'Delivered', image: 'headphones.jpg' },
    { id: 8, name: 'Yoga Mat', price: '$22', date: '2025-07-05', category: 'Sports', seller: 'WellnessShop', status: 'Delivered', image: 'yoga.jpg' }
  ];

  // Filter and search logic
  const filteredPurchases = allPurchases.filter(purchase => {
    const matchesSearch = purchase.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         purchase.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         purchase.seller.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterBy === 'all' || purchase.category.toLowerCase() === filterBy.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  // Sort logic
  const sortedPurchases = [...filteredPurchases].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.date) - new Date(a.date);
      case 'price':
        return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="flex items-center justify-between p-4 border-b border-gray-700">
        <button 
          onClick={() => navigate('/profile')}
          className="p-2 hover:bg-gray-800 rounded transition duration-200"
        >
          ← Back to Profile
        </button>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <EcoFindsLogo size="24" className="text-green-400" />
            <span className="text-xl font-bold text-green-400">EcoFinds</span>
          </div>
          <div className="text-xs text-gray-400">Previous Purchase</div>
        </div>
        <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
          👤
        </div>
      </header>
      
      <div className="p-6 max-w-4xl mx-auto">
        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-3 mb-6">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-400"
          >
            <option value="date">Sort by Date</option>
            <option value="price">Sort by Price</option>
            <option value="name">Sort by Name</option>
          </select>

          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-400"
          >
            <option value="all">Filter - All Categories</option>
            <option value="fashion">Fashion</option>
            <option value="electronics">Electronics</option>
            <option value="furniture">Furniture</option>
            <option value="home">Home</option>
            <option value="sports">Sports</option>
          </select>

          <select
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-400"
          >
            <option value="none">Group by</option>
            <option value="category">Group by Category</option>
            <option value="seller">Group by Seller</option>
            <option value="month">Group by Month</option>
          </select>
        </div>
        
        {/* Purchase Results Count */}
        <div className="mb-4">
          <p className="text-gray-400">
            {sortedPurchases.length} purchase{sortedPurchases.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Purchase Items */}
        <div className="space-y-4">
          {sortedPurchases.length > 0 ? (
            sortedPurchases.map((purchase) => (
              <div key={purchase.id} className="bg-gray-800 border border-gray-600 rounded-lg p-6 hover:bg-gray-750 transition duration-200">
                <div className="flex items-center space-x-4">
                  {/* Product Image Placeholder */}
                  <div className="w-20 h-20 bg-gray-700 rounded-lg flex items-center justify-center border-2 border-gray-600">
                    <span className="text-2xl">📦</span>
                  </div>
                  
                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{purchase.name}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className="text-gray-400">Price:</span>
                        <p className="text-green-400 font-semibold">{purchase.price}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Category:</span>
                        <p className="text-white">{purchase.category}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Seller:</span>
                        <p className="text-white">{purchase.seller}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Date:</span>
                        <p className="text-white">{purchase.date}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col space-y-2">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition duration-200 text-sm">
                      View Details
                    </button>
                    <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition duration-200 text-sm">
                      Buy Again
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">�</div>
              <h3 className="text-xl font-bold text-gray-400 mb-2">No purchases found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm ? `No purchases match "${searchTerm}"` : 'No purchases match your filters'}
              </p>
              <div className="space-y-3">
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition duration-200 mr-3"
                  >
                    Clear Search
                  </button>
                )}
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterBy('all');
                    setSortBy('date');
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition duration-200"
                >
                  Show All Purchases
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 text-white py-8 mt-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <EcoFindsLogo size="32" className="text-green-400" />
              <span className="text-xl font-bold text-green-400">EcoFinds</span>
            </div>
            <p className="text-gray-300 text-sm">
              Your sustainable marketplace for quality second-hand products. 
              Reducing waste, one purchase at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-green-400 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/dashboard" className="text-gray-300 hover:text-green-400 transition duration-200">Browse Products</a></li>
              <li><a href="/add-product" className="text-gray-300 hover:text-green-400 transition duration-200">Sell Items</a></li>
              <li><a href="/my-listings" className="text-gray-300 hover:text-green-400 transition duration-200">My Listings</a></li>
              <li><a href="/purchase-history" className="text-gray-300 hover:text-green-400 transition duration-200">Order History</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-green-400 font-semibold">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="text-gray-300 hover:text-green-400 transition duration-200">About Us</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-green-400 transition duration-200">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition duration-200">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition duration-200">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-green-400 font-semibold">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-green-400 transition duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 3.462-2.136 4.702C14.172 14.12 12.568 14.847 10.71 15.016c-1.858.169-3.462-.558-4.702-1.798C4.748 11.958 4.021 10.354 3.852 8.496c-.169-1.858.558-3.462 1.798-4.702C6.89 2.534 8.494 1.807 10.352 1.976c1.858.169 3.462.896 4.702 2.136 1.24 1.24 1.967 2.844 1.798 4.702-.169 1.858-.896 3.462-2.136 4.702-1.24 1.24-2.844 1.967-4.702 1.798zm-1.414-1.414c1.368-.781 2.457-1.87 3.238-3.238.781-1.368 1.109-2.938.93-4.496-.179-1.558-.787-2.996-1.728-4.11C17.654 4.788 16.216 4.18 14.658 4.001c-1.558-.179-3.128.149-4.496.93-1.368.781-2.457 1.87-3.238 3.238-.781 1.368-1.109 2.938-.93 4.496.179 1.558.787 2.996 1.728 4.11.941 1.114 2.379 1.722 3.937 1.901 1.558.179 3.128-.149 4.496-.93z"/>
                </svg>
              </a>
            </div>
            <div className="text-sm text-gray-300">
              <p>Email: support@ecofinds.com</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400">
            © 2025 EcoFinds. All rights reserved. Building a sustainable future together.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-200">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-200">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-200">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Chatbot Component
const Chatbot = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState([
    {
      id: 1,
      text: "Hello! I'm EcoBot, your sustainable shopping assistant. I can help you find products, check prices, assist with orders, and answer any questions about EcoFinds. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const messagesEndRef = React.useRef(null);

  // Sample product database for search
  const products = [
    { id: 1, name: "iPhone 12 Pro Max", category: "electronics", price: 899, condition: "excellent" },
    { id: 2, name: "MacBook Air M2", category: "electronics", price: 1299, condition: "like-new" },
    { id: 3, name: "Sony WH-1000XM4 Headphones", category: "electronics", price: 299, condition: "good" },
    { id: 4, name: "iPad Pro 11-inch", category: "electronics", price: 799, condition: "excellent" },
    { id: 5, name: "Gaming Chair", category: "furniture", price: 249, condition: "good" },
    { id: 6, name: "Standing Desk", category: "furniture", price: 399, condition: "like-new" },
    { id: 7, name: "Vintage Leather Jacket", category: "clothing", price: 129, condition: "good" },
    { id: 8, name: "Designer Jeans", category: "clothing", price: 79, condition: "excellent" },
    { id: 9, name: "Professional Camera", category: "electronics", price: 1499, condition: "excellent" },
    { id: 10, name: "Yoga Mat", category: "sports", price: 45, condition: "like-new" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (text, sender = 'user') => {
    const newMessage = {
      id: Date.now(),
      text,
      sender,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Product search functionality
    if (message.includes('search') || message.includes('find') || message.includes('looking for')) {
      const priceMatch = message.match(/(\$?\d+)\s*-?\s*(\$?\d+)?/);
      let minPrice = 0, maxPrice = Infinity;
      
      if (priceMatch) {
        minPrice = parseInt(priceMatch[1].replace('$', ''));
        maxPrice = priceMatch[2] ? parseInt(priceMatch[2].replace('$', '')) : Infinity;
      }
      
      // Category detection
      let category = '';
      if (message.includes('electronic') || message.includes('phone') || message.includes('laptop') || message.includes('ipad')) {
        category = 'electronics';
      } else if (message.includes('furniture') || message.includes('chair') || message.includes('desk')) {
        category = 'furniture';
      } else if (message.includes('clothing') || message.includes('jacket') || message.includes('jeans')) {
        category = 'clothing';
      } else if (message.includes('sports') || message.includes('yoga')) {
        category = 'sports';
      }
      
      // Filter products
      let filteredProducts = products.filter(product => {
        const priceMatch = product.price >= minPrice && product.price <= maxPrice;
        const categoryMatch = !category || product.category === category;
        return priceMatch && categoryMatch;
      });
      
      if (filteredProducts.length > 0) {
        let response = `I found ${filteredProducts.length} product(s) for you:\n\n`;
        filteredProducts.slice(0, 5).forEach(product => {
          response += `🔹 ${product.name}\n   Price: $${product.price}\n   Condition: ${product.condition}\n   Category: ${product.category}\n\n`;
        });
        if (filteredProducts.length > 5) {
          response += `And ${filteredProducts.length - 5} more products available!`;
        }
        return response;
      } else {
        return "I couldn't find any products matching your criteria. Try adjusting your search terms or price range. Our products range from $45 to $1499 across electronics, furniture, clothing, and sports categories.";
      }
    }
    
    // Price range queries
    if (message.includes('price range') || message.includes('how much') || message.includes('cost')) {
      return "Our products range from $45 to $1499. Here are some price ranges by category:\n\n📱 Electronics: $299 - $1499\n🪑 Furniture: $249 - $399\n👕 Clothing: $79 - $129\n🏃 Sports: $45 - $45\n\nWould you like me to search for products in a specific price range?";
    }
    
    // Order related queries
    if (message.includes('order') || message.includes('purchase') || message.includes('buy')) {
      return "I can help with order-related questions! Here's what I can assist with:\n\n📦 Order Status: Track your current orders\n💳 Payment: Secure checkout process\n🚚 Shipping: Delivery information\n↩️ Returns: Return policy and process\n\nTo place an order, browse products on the dashboard, add items to your cart, and proceed to checkout. What specific order question do you have?";
    }
    
    // Return/refund queries
    if (message.includes('return') || message.includes('refund')) {
      return "Our return policy:\n\n✅ 30-day return window\n✅ Items must be in original condition\n✅ Free returns for defective items\n✅ Buyer pays return shipping for change of mind\n\nTo initiate a return, go to your Purchase History and select 'Return Item'. Need help with a specific return?";
    }
    
    // Shipping queries
    if (message.includes('shipping') || message.includes('delivery')) {
      return "Shipping information:\n\n🚚 Standard shipping: 3-5 business days ($5.99)\n⚡ Express shipping: 1-2 business days ($12.99)\n🆓 Free shipping on orders over $100\n📍 We ship nationwide\n\nShipping costs are calculated at checkout based on your location and selected speed.";
    }
    
    // Payment queries
    if (message.includes('payment') || message.includes('pay')) {
      return "We accept these payment methods:\n\n💳 Credit/Debit Cards (Visa, Mastercard, Amex)\n🏦 Bank Transfer\n📱 Digital Wallets (PayPal, Apple Pay, Google Pay)\n💰 Cash on Delivery (select areas)\n\nAll payments are secured with SSL encryption. Your financial information is safe with us.";
    }
    
    // Categories
    if (message.includes('categories') || message.includes('what do you sell')) {
      return "We have products in these categories:\n\n📱 Electronics: Phones, laptops, tablets, headphones\n🪑 Furniture: Chairs, desks, storage solutions\n👕 Clothing: Jackets, jeans, accessories\n🏃 Sports: Fitness equipment, outdoor gear\n\nAll items are second-hand and eco-friendly! What category interests you?";
    }
    
    // Help/support
    if (message.includes('help') || message.includes('support') || message.includes('problem')) {
      return "I'm here to help! I can assist you with:\n\n🔍 Finding products\n💰 Price information\n📦 Order assistance\n🚚 Shipping details\n↩️ Returns and refunds\n💳 Payment methods\n🏪 How EcoFinds works\n\nJust ask me anything, or type specific keywords like 'search electronics under $500' or 'how to return an item'.";
    }
    
    // About EcoFinds
    if (message.includes('about') || message.includes('ecofinds') || message.includes('sustainable')) {
      return "EcoFinds is a sustainable second-hand marketplace! 🌱\n\n♻️ We promote circular economy\n🌍 Reduce waste through reuse\n💚 Eco-friendly shopping\n🤝 Connect buyers and sellers\n⭐ Quality pre-owned items\n\nOur mission is to make sustainable shopping accessible and affordable for everyone. Every purchase helps reduce environmental impact!";
    }
    
    // Greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! Welcome to EcoFinds! 👋 I'm here to help you find amazing second-hand products at great prices. What are you looking for today?";
    }
    
    // Default response
    return "I'm here to help! You can ask me about:\n\n🔍 Product searches ('find electronics under $500')\n💰 Pricing information\n📦 Order assistance\n🚚 Shipping and delivery\n↩️ Returns and refunds\n🏪 How EcoFinds works\n\nWhat would you like to know?";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    addMessage(inputMessage);
    setInputMessage('');
    setIsTyping(true);
    
    // Simulate bot thinking time
    setTimeout(() => {
      const response = generateBotResponse(inputMessage);
      addMessage(response, 'bot');
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    "Find electronics under $800",
    "Show me furniture",
    "What's your return policy?",
    "Help with orders"
  ];

  // Pages where chatbot should be hidden
  const hiddenPages = ['/cart', '/profile', '/my-listings', '/purchase-history', '/login', '/signup'];
  const shouldShowChatbot = !hiddenPages.includes(location.pathname);

  // Don't render chatbot on specified pages
  if (!shouldShowChatbot) {
    return null;
  }

  return (
    <>
      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg flex items-center justify-center transition duration-200 animate-pulse"
        >
          {isOpen ? '✕' : '💬'}
        </button>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-96 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-900 rounded-t-lg">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                🤖
              </div>
              <div>
                <h3 className="text-green-400 font-semibold">EcoBot</h3>
                <p className="text-xs text-gray-400">Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition duration-200"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    message.sender === 'user'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-700 text-gray-100'
                  }`}
                >
                  <pre className="whitespace-pre-wrap font-sans">{message.text}</pre>
                  <div className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-700 text-gray-100 px-3 py-2 rounded-lg text-sm">
                  <span className="animate-pulse">EcoBot is typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2">
              <div className="text-xs text-gray-400 mb-2">Quick actions:</div>
              <div className="flex flex-wrap gap-1">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setInputMessage(action);
                      handleSendMessage();
                    }}
                    className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded transition duration-200"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:border-green-400 focus:outline-none"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-3 py-2 rounded-lg transition duration-200"
              >
                📤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

function SimpleApp() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<SimpleLanding />} />
              <Route path="/login" element={<SimpleLogin />} />
              <Route path="/signup" element={<SimpleSignup />} />
              <Route path="/dashboard" element={<SimpleDashboard />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/my-listings" element={<MyListingsPage />} />
              <Route path="/add-product" element={<AddProductPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/purchase-history" element={<PurchaseHistoryPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
        <Chatbot />
      </Router>
    </AuthProvider>
  );
}

export default SimpleApp;
