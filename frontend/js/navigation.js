// frontend/js/navigation.js

// Navigation functionality
document.addEventListener('DOMContentLoaded', async function() {
    // Navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');
    const navToggle = document.querySelector('.nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const searchBtn = document.querySelector('.btn-icon .fa-search');
    const searchBar = document.querySelector('.search-bar');
    const categoryGrid = document.querySelector('.category-grid');


    // Show section based on URL hash or default to home
    function showSection(sectionId = 'home') {
        sections.forEach(section => {
            section.style.display = section.id === sectionId ? 'block' : 'none';
        });
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
    }

// Fetch navigation data from the backend
    async function fetchNavigation() {
        try {
            const response = await fetch('http://localhost:8000/api/navigation');
            const data = await response.json();
            if (data.status === 'success') {
                updateNavigationUI(data.data);
            }
        } catch (error) {
            console.error('Error fetching navigation:', error);
        }
    }

    // Fetch categories from the backend
    async function fetchCategories() {
        try {
            const response = await fetch('http://localhost:8000/api/categories');
            const data = await response.json();
            if (data.status === 'success' && categoryGrid) {
                updateCategoriesUI(data.data);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
            updateCategoriesUI(getDefaultCategories());
        }
    }

function getDefaultCategories() {
    return [
        { id: 1, name: 'Fashion', slug: 'fashion', icon: 'tshirt' },
        { id: 2, name: 'Electronics', slug: 'electronics', icon: 'mobile-alt' },
        { id: 3, name: 'Home', slug: 'home', icon: 'home' },
        { id: 4, name: 'Health', slug: 'health', icon: 'heartbeat' }
    ];
}


    // Update navigation UI with fetched data
    function updateNavigationUI(navItems) {
        const mobileNav = document.querySelector('.mobile-nav ul');
        const bottomNav = document.querySelector('.bottom-nav');
        
        if (mobileNav) {
            mobileNav.innerHTML = navItems.map(item => `
                <li>
                    <a href="${item.url}" class="nav-link ${item.requiresAuth ? 'requires-auth' : ''}">
                        <i class="fas fa-${item.icon}"></i> ${item.title}
                    </a>
                </li>
            `).join('');
        }

        if (bottomNav) {
            bottomNav.innerHTML = navItems.map(item => `
                <a href="${item.url}" class="nav-item" data-nav="${item.url.replace('/', '')}">
                    <i class="fas fa-${item.icon}"></i>
                    <span>${item.title}</span>
                    ${item.title === 'Cart' ? '<span class="badge cart-badge">0</span>' : ''}
                </a>
            `).join('');
        }
    }

    // Update categories UI with fetched data
    function updateCategoriesUI(categories) {
        if (categoryGrid) {
            categoryGrid.innerHTML = categories.map(category => `
                <div class="category-card" data-category="${category.slug}">
                    <div class="category-icon"><i class="fas fa-${category.icon}"></i></div>
                    <span>${category.name}</span>
                </div>
            `).join('');

            // Add click handlers to category cards
            document.querySelectorAll('.category-card').forEach(card => {
                card.addEventListener('click', () => {
                    const categorySlug = card.getAttribute('data-category');
                    const category = categories.find(c => c.slug === categorySlug);
                if (category) {
                    showCategoryProducts(category.id);
                }
                    // You would typically load category products here
                });
            });
        }
    }
    async function showCategoryProducts(categoryId) {
    try {
        const response = await fetch(`http://localhost:8000/api/categories/${categoryId}`);
        const data = await response.json();
        
        if (data.status === 'success') {
            // Update the UI to show products in this category
            const productsSection = document.getElementById('products-section');
            if (productsSection) {
                productsSection.innerHTML = `
                    <h2>${data.data.name}</h2>
                    <div class="product-grid">
                        ${data.data.products.map(product => `
                            <div class="product-card" data-product-id="${product.id}">
                                <div class="product-image" style="background-image: url('${product.image}')"></div>
                                <div class="product-info">
                                    <h3 class="product-title">${product.name}</h3>
                                    <p class="product-price">$${product.price.toFixed(2)}</p>
                                    <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
                
                // Add event listeners to the "Add to Cart" buttons
                document.querySelectorAll('.add-to-cart').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const productId = e.target.getAttribute('data-product-id');
                        addToCart(productId);
                    });
                });
            }
            
            // Show the products section
            showSection('products-section');
        }
    } catch (error) {
        console.error('Error fetching category products:', error);
        // Show error message to user
        alert('Failed to load category products. Please try again.');
    }
}
async function addToCart(productId, quantity = 1) {
    try {
        const response = await fetch(`http://localhost:8000/api/cart/add/${productId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
            },
            body: JSON.stringify({ quantity })
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            // Update cart count
            const cartCount = Object.values(data.data).reduce((total, item) => total + item.quantity, 0);
            updateCartCount(cartCount);
            
            // Show success message
            showNotification('Product added to cart!');
        }
    } catch (error) {
        console.error('Error adding to cart:', error);
        showNotification('Failed to add product to cart', 'error');
    }
}
   function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // ... existing initialization code ...
    
    // Initialize cart count
    updateCartCount();
    
    // Fetch categories
    fetchCategories();
    
    // Check for hash on page load
    if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        if (sectionId.startsWith('category/')) {
            const categorySlug = sectionId.split('/')[1];
            // You would need to fetch the category by slug first
            // For now, this is a simplified version
            showSection('products-section');
        } else {
            showSection(sectionId);
        }
    }
});

    // Initialize navigation
    fetchNavigation();
    fetchCategories();
});

    // Handle navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            window.location.hash = sectionId;
            showSection(sectionId);
            
            // Close mobile menu if open
            if (mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Toggle mobile navigation
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            mobileNav.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    // Toggle search bar
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            searchBar.classList.toggle('active');
            if (searchBar.classList.contains('active')) {
                searchBar.querySelector('input').focus();
            }
        });
    }

    // Handle initial page load
    const initialSection = window.location.hash ? window.location.hash.substring(1) : 'home';
    showSection(initialSection);

    // Handle browser back/forward buttons
    window.addEventListener('popstate', function() {
        const sectionId = window.location.hash ? window.location.hash.substring(1) : 'home';
        showSection(sectionId);
    });


// Cart functionality
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
    }

    addItem(product, quantity = 1) {
        // Implementation for adding items to cart
    }

    updateCartCount() {
        const count = this.items.reduce((total, item) => total + item.quantity, 0);
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'flex' : 'none';
        }
    }
}

// Initialize cart
const cart = new Cart();