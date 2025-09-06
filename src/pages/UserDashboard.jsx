import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    displayName: user?.displayName || 'EcoFinder User',
    email: user?.email || 'user@example.com',
    phone: '+91 9876543210',
    location: 'Mumbai, Maharashtra',
    bio: 'Passionate about sustainable living and finding great deals on quality second-hand items.',
    joinDate: '2024-01-01',
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      marketingEmails: true,
      priceAlerts: true
    }
  });

  // Mock statistics data
  const userStats = {
    totalListings: 8,
    activeListing: 4,
    soldItems: 3,
    totalPurchases: 12,
    totalSpent: 58750,
    totalEarned: 15200,
    memberSince: '3 months',
    rating: 4.8,
    reviews: 15
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('preferences.')) {
      const prefKey = name.split('.')[1];
      setProfileData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [prefKey]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setProfileData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSaveProfile = () => {
    // In a real app, send to backend
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Profile Information</h3>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-200"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Picture */}
          <div className="md:col-span-2 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                {profileData.displayName.charAt(0).toUpperCase()}
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition duration-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Form Fields */}
          <div>
            <label className="block text-sm font-medium mb-2">Display Name</label>
            <input
              type="text"
              name="displayName"
              value={profileData.displayName}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <input
              type="tel"
              name="phone"
              value={profileData.phone}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={profileData.location}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent disabled:opacity-50"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleInputChange}
              disabled={!isEditing}
              rows="3"
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent disabled:opacity-50"
            />
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex gap-3">
            <button
              onClick={handleSaveProfile}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition duration-200"
            >
              Save Changes
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition duration-200"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderStatsTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-green-400 mb-2">Selling Stats</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Total Listings:</span>
            <span className="font-semibold">{userStats.totalListings}</span>
          </div>
          <div className="flex justify-between">
            <span>Active Listings:</span>
            <span className="font-semibold">{userStats.activeListing}</span>
          </div>
          <div className="flex justify-between">
            <span>Items Sold:</span>
            <span className="font-semibold">{userStats.soldItems}</span>
          </div>
          <div className="flex justify-between">
            <span>Total Earned:</span>
            <span className="font-semibold text-green-400">₹{userStats.totalEarned.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-blue-400 mb-2">Buying Stats</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Total Purchases:</span>
            <span className="font-semibold">{userStats.totalPurchases}</span>
          </div>
          <div className="flex justify-between">
            <span>Total Spent:</span>
            <span className="font-semibold text-blue-400">₹{userStats.totalSpent.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Money Saved:</span>
            <span className="font-semibold text-green-400">₹{(userStats.totalSpent * 0.3).toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-400">
            *Estimated savings vs new prices
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-purple-400 mb-2">Community</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Member Since:</span>
            <span className="font-semibold">{userStats.memberSince}</span>
          </div>
          <div className="flex justify-between">
            <span>Rating:</span>
            <span className="font-semibold flex items-center">
              {userStats.rating}
              <svg className="w-4 h-4 ml-1 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </span>
          </div>
          <div className="flex justify-between">
            <span>Reviews:</span>
            <span className="font-semibold">{userStats.reviews}</span>
          </div>
        </div>
      </div>

      {/* Environmental Impact */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 md:col-span-2 lg:col-span-3">
        <h3 className="text-lg font-semibold text-green-400 mb-4">🌱 Your Environmental Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">24 kg</div>
            <div className="text-sm text-gray-400">CO₂ Saved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">15</div>
            <div className="text-sm text-gray-400">Items Recycled</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">89%</div>
            <div className="text-sm text-gray-400">Waste Reduction</div>
          </div>
        </div>
        <p className="text-sm text-gray-400 text-center mt-4">
          Thank you for contributing to a more sustainable future! 🌍
        </p>
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {Object.entries(profileData.preferences).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <label className="text-sm font-medium">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </label>
              <input
                type="checkbox"
                name={`preferences.${key}`}
                checked={value}
                onChange={handleInputChange}
                className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4">Account Actions</h3>
        <div className="space-y-3">
          <button className="w-full text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition duration-200">
            Change Password
          </button>
          <button className="w-full text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition duration-200">
            Download My Data
          </button>
          <button className="w-full text-left p-3 bg-yellow-700 hover:bg-yellow-600 rounded-lg transition duration-200">
            Deactivate Account
          </button>
          <button 
            onClick={handleLogout}
            className="w-full text-left p-3 bg-red-700 hover:bg-red-600 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-400 mb-8">User Dashboard</h1>

        {/* User Info Header */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-xl font-bold text-white">
              {profileData.displayName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{profileData.displayName}</h2>
              <p className="text-gray-400">{profileData.email}</p>
              <p className="text-sm text-gray-500">Member since {new Date(profileData.joinDate).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-700 mb-8">
          {[
            { key: 'profile', label: 'Profile', icon: '👤' },
            { key: 'stats', label: 'Statistics', icon: '📊' },
            { key: 'settings', label: 'Settings', icon: '⚙️' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition duration-200 ${
                activeTab === tab.key
                  ? 'border-green-400 text-green-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'stats' && renderStatsTab()}
        {activeTab === 'settings' && renderSettingsTab()}
      </div>
    </div>
  );
};

export default UserDashboard;
