import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MyListings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('active');

  // Mock listings data for the current user
  const mockListings = [
    {
      id: 3,
      title: "Samsung Galaxy S21",
      category: "Electronics",
      price: 32000,
      condition: "Good",
      status: "active",
      views: 45,
      datePosted: "2024-01-10",
      image: "https://via.placeholder.com/150x150/374151/10b981?text=Galaxy+S21"
    },
    {
      id: 4,
      title: "Leather Sofa Set",
      category: "Furniture",
      price: 15000,
      condition: "Fair",
      status: "active",
      views: 23,
      datePosted: "2024-01-08",
      image: "https://via.placeholder.com/150x150/374151/10b981?text=Leather+Sofa"
    },
    {
      id: 5,
      title: "Gaming Laptop",
      category: "Electronics",
      price: 55000,
      condition: "Like New",
      status: "sold",
      views: 89,
      datePosted: "2024-01-05",
      soldDate: "2024-01-12",
      image: "https://via.placeholder.com/150x150/374151/10b981?text=Gaming+Laptop"
    },
    {
      id: 6,
      title: "Study Books Set",
      category: "Books",
      price: 800,
      condition: "Good",
      status: "inactive",
      views: 12,
      datePosted: "2024-01-03",
      image: "https://via.placeholder.com/150x150/374151/10b981?text=Study+Books"
    }
  ];

  const activeListings = mockListings.filter(item => item.status === 'active');
  const soldListings = mockListings.filter(item => item.status === 'sold');
  const inactiveListings = mockListings.filter(item => item.status === 'inactive');

  const handleToggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    alert(`Product ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully!`);
  };

  const handleDeleteListing = (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      alert('Listing deleted successfully!');
    }
  };

  const handleEditListing = (id) => {
    alert(`Edit functionality for listing ${id} would open here`);
  };

  const renderListingCard = (listing) => (
    <div key={listing.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <div className="flex gap-4">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-24 h-24 object-cover rounded-lg bg-gray-700"
        />
        
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-white">{listing.title}</h3>
            <span className="text-xl font-bold text-green-400">₹{listing.price.toLocaleString()}</span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-2">
            <span>{listing.category}</span>
            <span>•</span>
            <span>{listing.condition}</span>
            <span>•</span>
            <span>{listing.views} views</span>
          </div>
          
          <div className="text-sm text-gray-400 mb-3">
            Posted: {new Date(listing.datePosted).toLocaleDateString()}
            {listing.soldDate && (
              <span className="ml-4">Sold: {new Date(listing.soldDate).toLocaleDateString()}</span>
            )}
          </div>
          
          <div className="flex gap-2">
            {listing.status === 'active' && (
              <>
                <button
                  onClick={() => handleEditListing(listing.id)}
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition duration-200"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleToggleStatus(listing.id, listing.status)}
                  className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm transition duration-200"
                >
                  Deactivate
                </button>
              </>
            )}
            
            {listing.status === 'inactive' && (
              <button
                onClick={() => handleToggleStatus(listing.id, listing.status)}
                className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition duration-200"
              >
                Activate
              </button>
            )}
            
            {listing.status !== 'sold' && (
              <button
                onClick={() => handleDeleteListing(listing.id)}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm transition duration-200"
              >
                Delete
              </button>
            )}
            
            <Link
              to={`/product/${listing.id}`}
              className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm transition duration-200"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-green-400">My Listings</h1>
          <Link
            to="/add-product"
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
          >
            + Add New Product
          </Link>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-green-400">Active Listings</h3>
            <p className="text-2xl font-bold">{activeListings.length}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-blue-400">Sold Items</h3>
            <p className="text-2xl font-bold">{soldListings.length}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-yellow-400">Inactive</h3>
            <p className="text-2xl font-bold">{inactiveListings.length}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-purple-400">Total Views</h3>
            <p className="text-2xl font-bold">{mockListings.reduce((sum, item) => sum + item.views, 0)}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700 mb-6">
          {[
            { key: 'active', label: 'Active', count: activeListings.length },
            { key: 'sold', label: 'Sold', count: soldListings.length },
            { key: 'inactive', label: 'Inactive', count: inactiveListings.length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 font-medium border-b-2 transition duration-200 ${
                activeTab === tab.key
                  ? 'border-green-400 text-green-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Listings Content */}
        <div className="space-y-4">
          {activeTab === 'active' && (
            <>
              {activeListings.length > 0 ? (
                activeListings.map(renderListingCard)
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📦</div>
                  <h3 className="text-xl font-semibold mb-2">No Active Listings</h3>
                  <p className="text-gray-400 mb-4">You don't have any active listings yet.</p>
                  <Link
                    to="/add-product"
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                  >
                    Create Your First Listing
                  </Link>
                </div>
              )}
            </>
          )}

          {activeTab === 'sold' && (
            <>
              {soldListings.length > 0 ? (
                soldListings.map(renderListingCard)
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-xl font-semibold mb-2">No Sold Items Yet</h3>
                  <p className="text-gray-400">Your sold items will appear here.</p>
                </div>
              )}
            </>
          )}

          {activeTab === 'inactive' && (
            <>
              {inactiveListings.length > 0 ? (
                inactiveListings.map(renderListingCard)
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">😴</div>
                  <h3 className="text-xl font-semibold mb-2">No Inactive Listings</h3>
                  <p className="text-gray-400">Your inactive listings will appear here.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyListings;
