import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Landing Page Component
const LandingPage = () => (
  <div className="min-h-screen bg-gray-900 text-white">
    {/* Header */}
    <header className="flex items-center justify-between p-4 border-b border-gray-700">
      <div className="flex items-center space-x-2">
        <button className="p-2 hover:bg-gray-800 rounded-lg">
          <div className="w-6 h-6 flex flex-col justify-center">
            <div className="w-full h-0.5 bg-white mb-1"></div>
            <div className="w-full h-0.5 bg-white mb-1"></div>
            <div className="w-full h-0.5 bg-white"></div>
          </div>
        </button>
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🌱</span>
          <span className="text-xl font-bold text-green-400">EcoFinds</span>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🛒</span>
          <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-sm font-bold">R</span>
        </div>
      </div>
    </header>

    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-bold text-red-400 mb-4">POINTS TO REMEMBER</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>• Responsive layout with branding (logo, tagline)</li>
              <li>• Search bar to filter products by keyword</li>
              <li>• Category sections for browsing different product types</li>
              <li>• Navigation to login, signup, and user profile if logged in</li>
              <li>• Should not be any dead buttons</li>
              <li>• Navigation to different pages should work as expected</li>
              <li>• Search bar should handle the "0 found" results properly</li>
              <li>• This should update the counter in real time</li>
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Search and Filters */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-6">
            <div className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Search..."
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
              <div className="flex space-x-4">
                <select className="p-2 bg-gray-700 border border-gray-600 rounded-lg text-white">
                  <option>Sort</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
                <select className="p-2 bg-gray-700 border border-gray-600 rounded-lg text-white">
                  <option>Filter</option>
                  <option>Electronics</option>
                  <option>Furniture</option>
                  <option>Clothing</option>
                </select>
                <select className="p-2 bg-gray-700 border border-gray-600 rounded-lg text-white">
                  <option>GroupBy</option>
                  <option>Category</option>
                  <option>Price Range</option>
                  <option>Condition</option>
                </select>
              </div>
            </div>
          </div>

          {/* Banner */}
          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 mb-6 text-center">
            <h2 className="text-3xl font-bold text-green-400 mb-4">Banner Image</h2>
            <p className="text-gray-300">Discover amazing second-hand products</p>
          </div>

          {/* Categories */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-bold text-white mb-4">All Categories</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-700 rounded-lg p-4 text-center hover:bg-gray-600 cursor-pointer">
                <div className="text-2xl mb-2">📱</div>
                <span className="text-sm">Electronics</span>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center hover:bg-gray-600 cursor-pointer">
                <div className="text-2xl mb-2">🪑</div>
                <span className="text-sm">Furniture</span>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center hover:bg-gray-600 cursor-pointer">
                <div className="text-2xl mb-2">👕</div>
                <span className="text-sm">Clothing</span>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                <div className="bg-gray-700 h-48 flex items-center justify-center">
                  <span className="text-gray-400 text-lg">Product Image</span>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-white mb-2">Product Title</h4>
                  <p className="text-gray-400 text-sm mb-3">Product Description - It should contain all the required fields</p>
                  <div className="flex items-center justify-between">
                    <span className="text-green-400 font-bold">₹999</span>
                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm">
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Call to Action */}
    <div className="bg-gray-800 border-t border-gray-700 p-8 text-center">
      <h2 className="text-2xl font-bold text-green-400 mb-4">Join EcoFinds Today!</h2>
      <p className="text-gray-300 mb-6">Start buying and selling sustainable second-hand products</p>
      <div className="space-x-4">
        <a
          href="/signup"
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
        >
          Sign Up
        </a>
        <a
          href="/login"
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
        >
          Login
        </a>
      </div>
    </div>
  </div>
);

// Simple test component with working login
const TestLogin = () => {
  const [formData, setFormData] = React.useState({ email: '', password: '' });
  const [loading, setLoading] = React.useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      alert('Login failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-green-400 mb-4">🌱 EcoFinds Login</h1>
        <p className="text-lg mb-8">Sustainable Second-Hand Marketplace</p>
        <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 w-96">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              required
            />
            <input 
              type="password" 
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              required
            />
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <p className="text-gray-400 mt-4">
            Don't have an account?{' '}
            <a href="/signup" className="text-green-400 hover:text-green-300">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

// Simple signup component with working functionality
const TestSignup = () => {
  const [formData, setFormData] = React.useState({
    name: '', email: '', password: '', confirmPassword: ''
  });
  const [loading, setLoading] = React.useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    setLoading(true);
    const result = await signup({
      displayName: formData.name,
      email: formData.email,
      password: formData.password
    });
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      alert('Signup failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-green-400 mb-4">🌱 EcoFinds Signup</h1>
        <p className="text-lg mb-8">Join the Sustainable Marketplace</p>
        <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 w-96">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input 
              type="text" 
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              required
            />
            <input 
              type="email" 
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              required
            />
            <input 
              type="password" 
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              required
            />
            <input 
              type="password" 
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              required
            />
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          <p className="text-gray-400 mt-4">
            Already have an account?{' '}
            <a href="/login" className="text-green-400 hover:text-green-300">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

// Dashboard component for after login
const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <nav className="bg-gray-800 p-4 border-b border-gray-700">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-400">🌱 EcoFinds</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-300">Welcome, {user?.displayName || 'User'}</span>
            <button 
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-bold mb-8">Your Sustainable Marketplace</h2>
        
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold text-green-400 mb-4">🛍️ Browse Products</h3>
            <p className="text-gray-300 mb-4">Discover eco-friendly second-hand items</p>
            <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition duration-200">
              Shop Now
            </button>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold text-blue-400 mb-4">📦 Sell Items</h3>
            <p className="text-gray-300 mb-4">List your items for others to buy</p>
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition duration-200">
              List Item
            </button>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold text-purple-400 mb-4">💚 My Orders</h3>
            <p className="text-gray-300 mb-4">Track your purchases and sales</p>
            <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition duration-200">
              View Orders
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
          <p className="text-gray-400">Welcome to EcoFinds! Start exploring sustainable products or list items to sell.</p>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<TestLogin />} />
          <Route path="/signup" element={<TestSignup />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
