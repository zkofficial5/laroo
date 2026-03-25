const API_BASE_URL = "http://127.0.0.1:8000/api";

const getToken = () => localStorage.getItem("token");

export const api = {
  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },

  async register(data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
  }) {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async logout() {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // ============================================
  // PROFILE ENDPOINTS (Phase 2)
  // ============================================

  // Get current user profile
  async getProfile() {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // Update profile (name, email, phone)
  async updateProfile(data: { name?: string; email?: string; phone?: string }) {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Change password
  async changePassword(data: {
    current_password: string;
    new_password: string;
    new_password_confirmation: string;
  }) {
    const response = await fetch(`${API_BASE_URL}/profile/password`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Upload avatar (profile picture)
  async uploadAvatar(file: File) {
    const formData = new FormData();
    formData.append("avatar", file);

    const response = await fetch(`${API_BASE_URL}/profile/avatar`, {
      method: "POST",
      headers: { Authorization: `Bearer ${getToken()}` },
      body: formData,
    });
    return response.json();
  },

  // ============================================
  // DASHBOARD STATS ENDPOINTS (Phase 2)
  // ============================================

  // Get dashboard stats (order count, wishlist count, etc.)
  async getDashboardStats() {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // ============================================
  // PRODUCTS
  // ============================================

  // Get all products (public - no auth needed)
  async getProducts() {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
  },

  // Get single product
  async getProduct(id: number) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    return response.json();
  },

  // Get all categories (public)
  async getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);
    return response.json();
  },

  // ============================================
  // CART
  // ============================================

  // Get cart (requires auth)
  async getCart() {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // Add item to cart (requires auth)
  async addToCart(productId: number, quantity: number = 1) {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ product_id: productId, quantity }),
    });
    return response.json();
  },

  // Update cart item quantity (requires auth)
  async updateCartItem(itemId: number, quantity: number) {
    const response = await fetch(`${API_BASE_URL}/cart/items/${itemId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ quantity }),
    });
    return response.json();
  },

  // Remove item from cart (requires auth)
  async removeFromCart(itemId: number) {
    const response = await fetch(`${API_BASE_URL}/cart/items/${itemId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // Clear cart (requires auth)
  async clearCart() {
    const response = await fetch(`${API_BASE_URL}/cart/clear`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // ============================================
  // ORDERS
  // ============================================

  // Get user's orders (requires auth)
  async getOrders() {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // Get single order details (requires auth)
  async getOrder(id: string) {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // Create order (requires auth)
  async createOrder(data: any) {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // ============================================
  // WISHLIST
  // ============================================

  // Get user's wishlist (requires auth)
  async getWishlist() {
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // Add to wishlist (requires auth)
  async addToWishlist(productId: number) {
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ product_id: productId }),
    });
    return response.json();
  },

  // Remove from wishlist (requires auth)
  async removeFromWishlist(id: number) {
    const response = await fetch(`${API_BASE_URL}/wishlist/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // ============================================
  // ADDRESSES
  // ============================================

  // Get user's addresses (requires auth)
  async getAddresses() {
    const response = await fetch(`${API_BASE_URL}/addresses`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },

  // Add address (requires auth)
  async addAddress(data: any) {
    const response = await fetch(`${API_BASE_URL}/addresses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Update address (requires auth)
  async updateAddress(id: number, data: any) {
    const response = await fetch(`${API_BASE_URL}/addresses/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Delete address (requires auth)
  async deleteAddress(id: number) {
    const response = await fetch(`${API_BASE_URL}/addresses/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.json();
  },
};
