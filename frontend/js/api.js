// API Service for handling all backend communication
const API_BASE_URL = 'http://localhost:8000/api'; // Laravel backend URL
const USE_CORS_PROXY = true; // Set to false in production

/**
 * Test the backend connection
 * @returns {Promise<Object>} The response from the server
 */
export const testBackendConnection = async () => {
    try {
        const url = USE_CORS_PROXY && window.CORS_PROXY 
            ? `${window.CORS_PROXY}${API_BASE_URL}/api/test`
            : `${API_BASE_URL}/api/test`;
            
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error connecting to backend:', error);
        throw error;
    }
};

/**
 * Fetch products from the backend
 * @returns {Promise<Array>} Array of products
 */
export const fetchProducts = async () => {
    try {
        const url = USE_CORS_PROXY && window.CORS_PROXY 
            ? `${window.CORS_PROXY}${API_BASE_URL}/api/products`
            : `${API_BASE_URL}/api/products`;
            
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Error fetching products:', error);
        // Return sample data if the API is not available (for development)
        return [
            { id: 1, name: 'Wireless Earbuds', price: 59.99, image: 'https://via.placeholder.com/150', category: 'Electronics' },
            { id: 2, name: 'Smart Watch', price: 199.99, image: 'https://via.placeholder.com/150', category: 'Electronics' },
            { id: 3, name: 'Cotton T-Shirt', price: 24.99, image: 'https://via.placeholder.com/150', category: 'Fashion' }
        ];
    }
};

/**
 * Add a product to the cart
 * @param {number} productId - The ID of the product to add
 * @param {number} quantity - The quantity to add
 * @returns {Promise<Object>} The updated cart
 */
export const addToCart = async (productId, quantity = 1) => {
    try {
        const url = USE_CORS_PROXY && window.CORS_PROXY 
            ? `${window.CORS_PROXY}${API_BASE_URL}/api/cart`
            : `${API_BASE_URL}/api/cart`;
            
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: JSON.stringify({ product_id: productId, quantity })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error adding to cart:', error);
        throw error;
    }
};
