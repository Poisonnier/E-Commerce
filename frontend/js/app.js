    const navMenu = document.querySelector('.bottom-nav');
    const searchBtn = document.querySelector('.fa-search')?.closest('button');
    const cartBtn = document.querySelector('.fa-shopping-cart')?.closest('button');

    // Initialize the app
    async function init() {
        try {
            // Test backend connection
            const connection = await testBackendConnection();
            console.log('Backend connection successful:', connection);
            
            // Load products from the backend
            products = await fetchProducts();
            renderProducts();
            setupEventListeners();
            updateCartCount();
        } catch (error) {
            console.error('Error initializing app:', error);
            // Fallback to sample data if there's an error
            products = [
                { id: 1, name: 'Wireless Earbuds', price: 59.99, image: 'https://via.placeholder.com/150', category: 'Electronics' },
                { id: 2, name: 'Smart Watch', price: 199.99, image: 'https://via.placeholder.com/150', category: 'Electronics' },
                { id: 3, name: 'Cotton T-Shirt', price: 24.99, image: 'https://via.placeholder.com/150', category: 'Fashion' },
                { id: 4, name: 'Running Shoes', price: 89.99, image: 'https://via.placeholder.com/150', category: 'Fashion' },
                { id: 5, name: 'Desk Lamp', price: 34.99, image: 'https://via.placeholder.com/150', category: 'Home' },
                { id: 6, name: 'Yoga Mat', price: 29.99, image: 'https://via.placeholder.com/150', category: 'Health' }
            ];
            renderProducts();
            setupEventListeners();
            updateCartCount();
        }
    }

    // Render products to the grid
    function renderProducts() {
        if (!productGrid) return;
        
        productGrid.innerHTML = products.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image" style="background-image: url('${product.image}')"></div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Set up event listeners
    function setupEventListeners() {
        // Mobile menu toggle
        if (navToggle) {
            navToggle.addEventListener('click', toggleMobileMenu);
        }

        // Search button
        if (searchBtn) {
            searchBtn.addEventListener('click', handleSearch);
        }

        // Cart button
        if (cartBtn) {
            cartBtn.addEventListener('click', showCart);
        }

        // Add to cart buttons
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
                const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
                const productId = parseInt(button.dataset.id);
                addToCart(productId);
            }
        });

        // Navigation items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                navItems.forEach(i => i.classList.remove('active'));
                this.classList.add('active');
                // Here you would handle navigation to different sections
                e.preventDefault();
            });
        });
    }

    // Toggle mobile menu
    function toggleMobileMenu() {
        document.body.classList.toggle('menu-open');
    }

    // Handle search
    function handleSearch() {
        const searchTerm = prompt('Search products:');
        if (searchTerm) {
            // In a real app, you would filter products and update the view
            console.log('Searching for:', searchTerm);
        }
    }

    // Show cart
    function showCart() {
        // In a real app, you would show a modal or navigate to cart page
        alert('Cart functionality will be implemented here');
    }

    // Add to cart
    async function addToCart(productId) {
        try {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            // Call the API to add to cart
            const response = await apiAddToCart(productId, 1);
            
            // Update local cart state (for UI)
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }

            updateCartCount();
            showAddedToCart(product);
            
            // Save cart to localStorage (as a fallback)
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (error) {
            console.error('Error adding to cart:', error);
            // Fallback to local storage if API fails
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }

            updateCartCount();
            showAddedToCart(product);
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }

    // Update cart count in the UI
    function updateCartCount() {
        if (!cartCount) return;
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }

    // Show added to cart feedback
    function showAddedToCart(product) {
        const notification = document.createElement('div');
        notification.className = 'notification fade-in';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${product.name} added to cart</span>
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Initialize the app
    init();
});

// Add some basic animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in-on-scroll');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('fade-in');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);

// Initialize animations on page load
window.addEventListener('load', animateOnScroll);
