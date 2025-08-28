// Sample product data
const products = [
    {
        id: 1,
        name: "iPhone 14 Pro Max",
        price: 1099,
        category: "Smartphones",
        image: "images/products/iphone14.jpg",
        featured: true
    },
    {
        id: 2,
        name: "MacBook Pro 16\"",
        price: 2399,
        category: "Laptops",
        image: "images/products/macbookpro.jpg",
        featured: true
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        price: 349,
        category: "Audio",
        image: "images/products/sonyheadphones.jpg",
        featured: true
    },
    {
        id: 4,
        name: "Apple Watch Ultra",
        price: 799,
        category: "Wearables",
        image: "images/products/applewatch.jpg",
        featured: true
    },
    {
        id: 5,
        name: "Samsung Galaxy S23 Ultra",
        price: 1199,
        category: "Smartphones",
        image: "images/products/samsungs23.jpg",
        featured: false
    },
    {
        id: 6,
        name: "iPad Pro 12.9\"",
        price: 1099,
        category: "Tablets",
        image: "images/products/ipadpro.jpg",
        featured: false
    }
];

// Load featured products
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    const featuredProducts = products.filter(product => product.featured);
    
    featuredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <div class="product-actions">
                    <button class="btn btn-primary">Add to Cart</button>
                    <button class="btn"><i class="fas fa-heart"></i></button>
                </div>
            </div>
        `;
        featuredContainer.appendChild(productCard);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedProducts();
    
    // Add event listeners for cart functionality
    const cartButtons = document.querySelectorAll('.btn-primary');
    cartButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Product added to cart!');
        });
    });
});