import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Mock cart data
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "iPhone 12 Pro",
      category: "Electronics",
      price: 45000,
      condition: "Good",
      seller: "techseller@example.com",
      sellerName: "Tech Seller",
      location: "Mumbai, Maharashtra",
      image: "https://via.placeholder.com/150x150/374151/10b981?text=iPhone+12+Pro",
      quantity: 1,
      dateAdded: "2024-01-15"
    },
    {
      id: 2,
      title: "Wooden Study Table",
      category: "Furniture",
      price: 3500,
      condition: "Like New",
      seller: "homeseller@example.com",
      sellerName: "Home Seller",
      location: "Delhi, Delhi",
      image: "https://via.placeholder.com/150x150/374151/10b981?text=Wooden+Table",
      quantity: 1,
      dateAdded: "2024-01-14"
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = cartItems.length > 0 ? 100 : 0; // Flat delivery fee
  const total = subtotal + deliveryFee - discount;

  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveItem(id);
      return;
    }
    
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleApplyPromo = () => {
    const validPromoCodes = {
      'ECOFIND10': 0.1,
      'SAVE500': 500,
      'FIRST50': 50
    };

    if (validPromoCodes[promoCode.toUpperCase()]) {
      const discountValue = validPromoCodes[promoCode.toUpperCase()];
      const discountAmount = discountValue < 1 
        ? subtotal * discountValue 
        : Math.min(discountValue, subtotal);
      
      setDiscount(discountAmount);
      alert(`Promo code applied! You saved ₹${discountAmount.toLocaleString()}`);
    } else {
      alert('Invalid promo code');
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    // In a real app, this would redirect to payment gateway
    alert('Redirecting to secure checkout...');
    // Simulate successful purchase
    setTimeout(() => {
      setCartItems([]);
      navigate('/previous-purchases');
    }, 1000);
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-green-400 mb-8">Shopping Cart</h1>
          
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Add some amazing second-hand items to get started!</p>
            <button
              onClick={handleContinueShopping}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-400 mb-8">Shopping Cart ({cartItems.length} items)</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-lg bg-gray-700"
                  />
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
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
                          Sold by: {item.sellerName} • {item.location}
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-red-400 hover:text-red-300 transition duration-200"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-400">Quantity:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition duration-200"
                          >
                            -
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition duration-200"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <span className="text-xl font-bold text-green-400">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            <button
              onClick={handleContinueShopping}
              className="flex items-center text-green-400 hover:text-green-300 transition duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Continue Shopping
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 sticky top-4">
              <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <hr className="border-gray-700" />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-green-400">₹{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Promo Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 p-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-200"
                  >
                    Apply
                  </button>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Try: ECOFIND10, SAVE500, FIRST50
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 mb-4"
              >
                Proceed to Checkout
              </button>

              {/* Payment Info */}
              <div className="text-xs text-gray-400 text-center">
                <p className="mb-2">🔒 Secure SSL Encryption</p>
                <p>We accept all major payment methods</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
