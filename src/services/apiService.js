// API Service for EcoFinds Backend Integration
// For demo purposes, this includes both real API calls and mock data when backend is unavailable

const BASE_URL = 'http://localhost:5000/api';
const USE_MOCK_DATA = true; // Set to false when backend is running

// Mock data for development
const MOCK_DATA = {
  categories: [
    { id: 1, name: 'electronics' },
    { id: 2, name: 'books' },
    { id: 3, name: 'sports' },
    { id: 4, name: 'clothing' },
    { id: 5, name: 'appliances' },
    { id: 6, name: 'gaming' },
    { id: 7, name: 'tools' },
    { id: 8, name: 'musical' },
    { id: 9, name: 'furniture' },
    { id: 10, name: 'automotive' }
  ],
  products: [
    {
      id: 1,
      user_id: 1,
      title: "iPhone 12 Pro Max - Unlocked",
      description: "Excellent condition iPhone 12 Pro Max, 256GB, Space Gray. Includes original charger and case.",
      category_id: 1,
      price: 899.99,
      image_url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      created_at: "2024-01-15T10:30:00Z",
      updated_at: "2024-01-15T10:30:00Z"
    },
    {
      id: 2,
      user_id: 2,
      title: "MacBook Air M2 - Like New",
      description: "2022 MacBook Air with M2 chip, 8GB RAM, 256GB SSD. Barely used, perfect for students.",
      category_id: 1,
      price: 1299.99,
      image_url: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
      created_at: "2024-01-14T15:45:00Z",
      updated_at: "2024-01-14T15:45:00Z"
    },
    {
      id: 3,
      user_id: 1,
      title: "Sony WH-1000XM4 Headphones",
      description: "Premium noise-canceling headphones in excellent condition. Perfect for travel and work.",
      category_id: 1,
      price: 299.99,
      image_url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
      created_at: "2024-01-13T09:20:00Z",
      updated_at: "2024-01-13T09:20:00Z"
    },
    {
      id: 4,
      user_id: 3,
      title: "iPad Pro 11-inch (3rd Gen)",
      description: "iPad Pro with Apple Pencil included. Great for digital art and productivity.",
      category_id: 1,
      price: 799.99,
      image_url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
      created_at: "2024-01-12T14:10:00Z",
      updated_at: "2024-01-12T14:10:00Z"
    },
    {
      id: 5,
      user_id: 2,
      title: "Ergonomic Office Chair",
      description: "Herman Miller Aeron chair, size B. Excellent lumbar support, perfect condition.",
      category_id: 9,
      price: 549.99,
      image_url: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400",
      created_at: "2024-01-11T11:30:00Z",
      updated_at: "2024-01-11T11:30:00Z"
    },
    {
      id: 6,
      user_id: 1,
      title: "Standing Desk - Adjustable",
      description: "Electric height-adjustable standing desk. Promotes healthy work habits.",
      category_id: 9,
      price: 399.99,
      image_url: "https://images.unsplash.com/photo-1631679706909-faf1ed8c8d80?w=400",
      created_at: "2024-01-10T16:45:00Z",
      updated_at: "2024-01-10T16:45:00Z"
    }
  ],
  users: [
    { id: 1, username: "john_doe", email: "john@example.com", created_at: "2024-01-01T00:00:00Z" },
    { id: 2, username: "jane_smith", email: "jane@example.com", created_at: "2024-01-02T00:00:00Z" },
    { id: 3, username: "bob_wilson", email: "bob@example.com", created_at: "2024-01-03T00:00:00Z" }
  ]
};

class ApiService {
  constructor() {
    this.token = localStorage.getItem('auth_token');
    this.currentUser = null;
  }

  // Helper method to set authorization headers
  getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
      ...(this.token && { 'Authorization': `Bearer ${this.token}` })
    };
  }

  // Set token for authenticated requests
  setToken(token) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  // Clear token on logout
  clearToken() {
    this.token = null;
    this.currentUser = null;
    localStorage.removeItem('auth_token');
  }

  // Generic API request method with fallback to mock data
  async request(endpoint, options = {}) {
    if (USE_MOCK_DATA) {
      return this.mockRequest(endpoint, options);
    }

    const url = `${BASE_URL}${endpoint}`;
    const config = {
      headers: this.getAuthHeaders(),
      ...options
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      // Fallback to mock data if API fails
      return this.mockRequest(endpoint, options);
    }
  }

  // Mock request handler for development
  async mockRequest(endpoint, options = {}) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700));

    const method = options.method || 'GET';
    const body = options.body ? JSON.parse(options.body) : null;

    // Route mock requests
    if (endpoint === '/auth/login') {
      if (body.email && body.password) {
        const user = MOCK_DATA.users.find(u => u.email === body.email);
        if (user) {
          const token = `mock_token_${user.id}_${Date.now()}`;
          this.currentUser = user;
          return {
            message: 'Login successful',
            access_token: token,
            user: user
          };
        }
      }
      throw new Error('Invalid credentials');
    }

    if (endpoint === '/auth/register') {
      if (body.username && body.email && body.password) {
        const newUser = {
          id: MOCK_DATA.users.length + 1,
          username: body.username,
          email: body.email,
          created_at: new Date().toISOString()
        };
        MOCK_DATA.users.push(newUser);
        const token = `mock_token_${newUser.id}_${Date.now()}`;
        this.currentUser = newUser;
        return {
          message: 'User registered',
          access_token: token,
          user: newUser
        };
      }
      throw new Error('Registration failed');
    }

    if (endpoint === '/users/me') {
      if (method === 'GET') {
        if (this.currentUser) {
          return this.currentUser;
        }
        throw new Error('Not authenticated');
      }
      if (method === 'PUT') {
        if (this.currentUser && body) {
          Object.assign(this.currentUser, body);
          return { message: 'Profile updated', user: this.currentUser };
        }
        throw new Error('Update failed');
      }
    }

    if (endpoint === '/categories') {
      return MOCK_DATA.categories;
    }

    if (endpoint.startsWith('/products')) {
      if (method === 'GET') {
        if (endpoint.includes('?')) {
          // Parse query parameters
          const [, queryString] = endpoint.split('?');
          const params = new URLSearchParams(queryString);
          let filteredProducts = [...MOCK_DATA.products];

          // Apply filters
          if (params.get('category')) {
            const categoryFilter = params.get('category');
            if (categoryFilter.match(/^\d+$/)) {
              filteredProducts = filteredProducts.filter(p => p.category_id === parseInt(categoryFilter));
            } else {
              const category = MOCK_DATA.categories.find(c => c.name.toLowerCase().includes(categoryFilter.toLowerCase()));
              if (category) {
                filteredProducts = filteredProducts.filter(p => p.category_id === category.id);
              }
            }
          }

          if (params.get('keyword')) {
            const keyword = params.get('keyword').toLowerCase();
            filteredProducts = filteredProducts.filter(p => 
              p.title.toLowerCase().includes(keyword) || 
              p.description.toLowerCase().includes(keyword)
            );
          }

          // Pagination
          const page = parseInt(params.get('page') || '1');
          const perPage = parseInt(params.get('per_page') || '20');
          const start = (page - 1) * perPage;
          const paginatedProducts = filteredProducts.slice(start, start + perPage);

          return {
            items: paginatedProducts,
            total: filteredProducts.length,
            page: page,
            per_page: perPage,
            pages: Math.ceil(filteredProducts.length / perPage)
          };
        } else if (endpoint.match(/\/products\/\d+$/)) {
          // Get single product
          const productId = parseInt(endpoint.split('/').pop());
          const product = MOCK_DATA.products.find(p => p.id === productId);
          if (product) {
            return product;
          }
          throw new Error('Product not found');
        } else {
          // Get all products
          return {
            items: MOCK_DATA.products,
            total: MOCK_DATA.products.length,
            page: 1,
            per_page: 20,
            pages: 1
          };
        }
      }

      if (method === 'POST') {
        if (this.currentUser && body) {
          const newProduct = {
            id: MOCK_DATA.products.length + 1,
            user_id: this.currentUser.id,
            ...body,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          MOCK_DATA.products.push(newProduct);
          return { message: 'Product created', product: newProduct };
        }
        throw new Error('Create product failed');
      }
    }

    if (endpoint === '/cart') {
      // Mock cart functionality
      return [];
    }

    if (endpoint === '/orders') {
      // Mock orders functionality
      return [];
    }

    throw new Error(`Mock endpoint not implemented: ${endpoint}`);
  }

  // ==================== AUTHENTICATION ====================
  
  async register(userData) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    
    if (response.access_token) {
      this.setToken(response.access_token);
    }
    
    return response;
  }

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    
    if (response.access_token) {
      this.setToken(response.access_token);
    }
    
    return response;
  }

  logout() {
    this.clearToken();
  }

  // ==================== USER PROFILE ====================
  
  async getProfile() {
    return await this.request('/users/me');
  }

  async updateProfile(profileData) {
    return await this.request('/users/me', {
      method: 'PUT',
      body: JSON.stringify(profileData)
    });
  }

  // ==================== CATEGORIES ====================
  
  async getCategories() {
    return await this.request('/categories');
  }

  // ==================== PRODUCTS ====================
  
  async getProducts(filters = {}) {
    const queryParams = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        queryParams.append(key, value);
      }
    });
    
    const endpoint = queryParams.toString() ? `/products?${queryParams}` : '/products';
    return await this.request(endpoint);
  }

  async getProduct(productId) {
    return await this.request(`/products/${productId}`);
  }

  async createProduct(productData) {
    return await this.request('/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    });
  }

  // ==================== CART ====================
  
  async getCart() {
    return await this.request('/cart');
  }

  async addToCart(productId, quantity = 1) {
    return await this.request('/cart', {
      method: 'POST',
      body: JSON.stringify({ product_id: productId, quantity })
    });
  }

  // ==================== AI FEATURES (Mock Implementation) ====================
  
  async suggestPrice(category, condition) {
    // Mock price suggestion based on category and condition
    const basePrices = {
      electronics: 500,
      furniture: 300,
      clothing: 50,
      books: 15,
      sports: 100
    };
    
    const conditionMultipliers = {
      'like-new': 0.9,
      'excellent': 0.8,
      'good': 0.6,
      'fair': 0.4,
      'poor': 0.2
    };
    
    const basePrice = basePrices[category] || 100;
    const multiplier = conditionMultipliers[condition] || 0.6;
    const suggestedPrice = Math.round(basePrice * multiplier * (0.8 + Math.random() * 0.4));
    
    return { suggested_price: suggestedPrice };
  }

  async getEcoImpact(category) {
    const ecoData = {
      electronics: { co2_kg: 80, water_liters: 190000, description: "Buying second-hand electronics saves significant manufacturing emissions" },
      clothing: { co2_kg: 33, water_liters: 3781, description: "Second-hand clothing reduces textile waste and water usage" },
      furniture: { co2_kg: 150, water_liters: 5000, description: "Reusing furniture prevents deforestation and reduces waste" },
      books: { co2_kg: 6, water_liters: 2700, description: "Second-hand books save paper and reduce carbon footprint" }
    };
    
    return { status: "success", data: ecoData[category] || { co2_kg: 50, water_liters: 1000, description: "Second-hand purchases reduce environmental impact" } };
  }

  // Helper methods
  async searchProducts(keyword, filters = {}) {
    return await this.getProducts({ keyword, ...filters });
  }

  async getProductsByCategory(category, filters = {}) {
    return await this.getProducts({ category, ...filters });
  }
}

// Create singleton instance
const apiService = new ApiService();

export default apiService;
