import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PreviousPurchases = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');

  // Mock purchase data
  const mockPurchases = [
    {
      id: 'ORD001',
      date: '2024-01-12',
      status: 'delivered',
      total: 45000,
      items: [
        {
          id: 1,
          title: "iPhone 12 Pro",
          category: "Electronics",
          price: 45000,
          condition: "Good",
          seller: "techseller@example.com",
          sellerName: "Tech Seller",
          image: "https://via.placeholder.com/100x100/374151/10b981?text=iPhone+12",
          quantity: 1
        }
      ],
      deliveryAddress: "123 Main Street, Mumbai, Maharashtra 400001",
      trackingNumber: "ECO123456789"
    },
    {
      id: 'ORD002',
      date: '2024-01-08',
      status: 'in_transit',
      total: 3600,
      items: [
        {
          id: 2,
          title: "Wooden Study Table",
          category: "Furniture",
          price: 3500,
          condition: "Like New",
          seller: "homeseller@example.com",
          sellerName: "Home Seller",
          image: "https://via.placeholder.com/100x100/374151/10b981?text=Table",
          quantity: 1
        }
      ],
      deliveryAddress: "456 Oak Avenue, Delhi, Delhi 110001",
      trackingNumber: "ECO987654321"
    },
    {
      id: 'ORD003',
      date: '2024-01-05',
      status: 'delivered',
      total: 1250,
      items: [
        {
          id: 7,
          title: "Nike Running Shoes",
          category: "Sports",
          price: 1200,
          condition: "Good",
          seller: "sportsgear@example.com",
          sellerName: "Sports Gear",
          image: "https://via.placeholder.com/100x100/374151/10b981?text=Nike+Shoes",
          quantity: 1
        }
      ],
      deliveryAddress: "789 Sports Complex, Bangalore, Karnataka 560001",
      trackingNumber: "ECO456789123"
    },
    {
      id: 'ORD004',
      date: '2024-01-03',
      status: 'cancelled',
      total: 2500,
      items: [
        {
          id: 8,
          title: "Gaming Chair",
          category: "Furniture",
          price: 2500,
          condition: "Fair",
          seller: "furniture@example.com",
          sellerName: "Furniture Store",
          image: "https://via.placeholder.com/100x100/374151/10b981?text=Gaming+Chair",
          quantity: 1
        }
      ],
      deliveryAddress: "321 Gamer Street, Pune, Maharashtra 411001",
      cancelReason: "Item no longer available"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-green-400 bg-green-900';
      case 'in_transit': return 'text-blue-400 bg-blue-900';
      case 'processing': return 'text-yellow-400 bg-yellow-900';
      case 'cancelled': return 'text-red-400 bg-red-900';
      default: return 'text-gray-400 bg-gray-700';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered': return 'Delivered';
      case 'in_transit': return 'In Transit';
      case 'processing': return 'Processing';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  };

  const filteredPurchases = activeTab === 'all' 
    ? mockPurchases 
    : mockPurchases.filter(purchase => purchase.status === activeTab);

  const handleReorder = (orderId) => {
    alert(`Reorder functionality for order ${orderId} would be implemented here`);
  };

  const handleTrackOrder = (trackingNumber) => {
    alert(`Tracking order with number: ${trackingNumber}`);
  };

  const handleReviewProduct = (productId) => {
    alert(`Review functionality for product ${productId} would open here`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-400 mb-8">My Purchases</h1>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-green-400">Total Orders</h3>
            <p className="text-2xl font-bold">{mockPurchases.length}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-blue-400">Delivered</h3>
            <p className="text-2xl font-bold">
              {mockPurchases.filter(p => p.status === 'delivered').length}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-yellow-400">In Transit</h3>
            <p className="text-2xl font-bold">
              {mockPurchases.filter(p => p.status === 'in_transit').length}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-purple-400">Total Spent</h3>
            <p className="text-2xl font-bold">
              ₹{mockPurchases.reduce((sum, order) => sum + order.total, 0).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex border-b border-gray-700 mb-6">
          {[
            { key: 'all', label: 'All Orders' },
            { key: 'delivered', label: 'Delivered' },
            { key: 'in_transit', label: 'In Transit' },
            { key: 'cancelled', label: 'Cancelled' }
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
              {tab.label}
            </button>
          ))}
        </div>

        {/* Purchase History */}
        <div className="space-y-6">
          {filteredPurchases.length > 0 ? (
            filteredPurchases.map(order => (
              <div key={order.id} className="bg-gray-800 rounded-lg border border-gray-700">
                {/* Order Header */}
                <div className="p-4 border-b border-gray-700">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">Order #{order.id}</h3>
                      <p className="text-sm text-gray-400">
                        Placed on {new Date(order.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                      <p className="text-lg font-bold text-green-400 mt-1">
                        ₹{order.total.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-4">
                  {order.items.map(item => (
                    <div key={item.id} className="flex gap-4 mb-4 last:mb-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-lg bg-gray-700"
                      />
                      
                      <div className="flex-1">
                        <Link
                          to={`/product/${item.id}`}
                          className="text-lg font-semibold text-white hover:text-green-400 transition duration-200"
                        >
                          {item.title}
                        </Link>
                        <div className="text-sm text-gray-400">
                          <span>{item.category}</span> • <span>{item.condition}</span>
                        </div>
                        <div className="text-sm text-gray-400">
                          Sold by: {item.sellerName}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm text-gray-400">Qty: {item.quantity}</span>
                          <span className="font-semibold">₹{item.price.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Actions */}
                <div className="p-4 border-t border-gray-700 bg-gray-750">
                  <div className="flex flex-wrap gap-3">
                    {order.status === 'delivered' && (
                      <>
                        <button
                          onClick={() => handleReviewProduct(order.items[0].id)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-200"
                        >
                          Write Review
                        </button>
                        <button
                          onClick={() => handleReorder(order.id)}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition duration-200"
                        >
                          Buy Again
                        </button>
                      </>
                    )}
                    
                    {order.status === 'in_transit' && order.trackingNumber && (
                      <button
                        onClick={() => handleTrackOrder(order.trackingNumber)}
                        className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition duration-200"
                      >
                        Track Order
                      </button>
                    )}

                    <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition duration-200">
                      View Details
                    </button>
                  </div>

                  {/* Delivery Address */}
                  <div className="mt-3 text-sm text-gray-400">
                    <strong>Delivery Address:</strong> {order.deliveryAddress}
                  </div>

                  {/* Additional Info */}
                  {order.trackingNumber && (
                    <div className="mt-1 text-sm text-gray-400">
                      <strong>Tracking:</strong> {order.trackingNumber}
                    </div>
                  )}

                  {order.cancelReason && (
                    <div className="mt-1 text-sm text-red-400">
                      <strong>Cancelled:</strong> {order.cancelReason}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <div className="text-8xl mb-6">📦</div>
              <h2 className="text-2xl font-semibold mb-4">
                {activeTab === 'all' ? 'No purchases yet' : `No ${activeTab} orders`}
              </h2>
              <p className="text-gray-400 mb-8">
                {activeTab === 'all' 
                  ? 'Start shopping to see your order history here!'
                  : `You don't have any ${activeTab} orders.`
                }
              </p>
              <Link
                to="/products"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
              >
                Start Shopping
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviousPurchases;
