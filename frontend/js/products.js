// Products Page Functionality
document.addEventListener("DOMContentLoaded", function () {
  // Load all products
  loadAllProducts();

  // Initialize product detail functionality if on product page
  if (document.querySelector(".product-detail")) {
    initProductDetail();
  }

  // Initialize cart functionality if on cart page
  if (document.querySelector(".shopping-cart")) {
    initCart();
  }
});

// Load all products for products page
function loadAllProducts() {
  const productsContainer = document.getElementById("all-products");
  if (!productsContainer) return;

  // Sample product data
  const products = [
    {
      id: 1,
      name: "iPhone 14 Pro Max",
      price: 1099,
      category: "Smartphones",
      image: "images/products/iphone14.jpg",
      rating: 4.9,
      reviews: 128,
    },
    {
      id: 2,
      name: 'MacBook Pro 16"',
      price: 2399,
      category: "Laptops",
      image: "images/products/macbookpro.jpg",
      rating: 4.8,
      reviews: 86,
    },
    {
      id: 3,
      name: "Sony WH-1000XM5",
      price: 349,
      category: "Audio",
      image: "images/products/sonyheadphones.jpg",
      rating: 4.7,
      reviews: 215,
    },
    {
      id: 4,
      name: "Apple Watch Ultra",
      price: 799,
      category: "Wearables",
      image: "images/products/applewatch.jpg",
      rating: 4.6,
      reviews: 94,
    },
    {
      id: 5,
      name: "Samsung Galaxy S23 Ultra",
      price: 1199,
      category: "Smartphones",
      image: "images/products/samsungs23.jpg",
      rating: 4.5,
      reviews: 78,
    },
    {
      id: 6,
      name: 'iPad Pro 12.9"',
      price: 1099,
      category: "Tablets",
      image: "images/products/ipadpro.jpg",
      rating: 4.7,
      reviews: 112,
    },
    {
      id: 7,
      name: "AirPods Pro (2nd Gen)",
      price: 249,
      category: "Audio",
      image: "images/products/airpodspro.jpg",
      rating: 4.8,
      reviews: 189,
    },
    {
      id: 8,
      name: "PlayStation 5",
      price: 499,
      category: "Gaming",
      image: "images/products/ps5.jpg",
      rating: 4.9,
      reviews: 256,
    },
    {
      id: 9,
      name: "Dell XPS 13",
      price: 1299,
      category: "Laptops",
      image: "images/products/dellxps.jpg",
      rating: 4.6,
      reviews: 92,
    },
  ];

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">${getStarRating(product.rating)}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <p class="product-price">$${product.price}</p>
                <div class="product-actions">
                    <button class="btn btn-primary">Add to Cart</button>
                    <button class="btn"><i class="fas fa-heart"></i></button>
                </div>
            </div>
        `;
    productsContainer.appendChild(productCard);
  });
}

// Get star rating HTML
function getStarRating(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  let starsHTML = "";

  for (let i = 0; i < fullStars; i++) {
    starsHTML += "★";
  }

  if (halfStar) {
    starsHTML += "½";
  }

  for (let i = 0; i < emptyStars; i++) {
    starsHTML += "☆";
  }

  return starsHTML;
}

// Initialize product detail page functionality
function initProductDetail() {
  // Thumbnail click handler
  const thumbnails = document.querySelectorAll(".thumbnail");
  const mainImage = document.getElementById("main-product-image");

  thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", function () {
      // Remove active class from all thumbnails
      thumbnails.forEach((t) => t.classList.remove("active"));

      // Add active class to clicked thumbnail
      this.classList.add("active");

      // Update main image (in a real app, this would change the src)
      // mainImage.src = this.querySelector('img').src;
    });
  });

  // Color option click handler
  const colorOptions = document.querySelectorAll(".color-option");
  colorOptions.forEach((option) => {
    option.addEventListener("click", function () {
      colorOptions.forEach((o) => o.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Storage option click handler
  const storageOptions = document.querySelectorAll(".storage-option");
  storageOptions.forEach((option) => {
    option.addEventListener("click", function () {
      storageOptions.forEach((o) => o.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Quantity selector
  const decreaseBtn = document.getElementById("decrease-qty");
  const increaseBtn = document.getElementById("increase-qty");
  const quantityInput = document.getElementById("product-quantity");

  decreaseBtn.addEventListener("click", function () {
    let value = parseInt(quantityInput.value);
    if (value > 1) {
      quantityInput.value = value - 1;
    }
  });

  increaseBtn.addEventListener("click", function () {
    let value = parseInt(quantityInput.value);
    if (value < 10) {
      quantityInput.value = value + 1;
    }
  });

  // Tab switching
  const tabLinks = document.querySelectorAll(".tabs-nav li");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabLinks.forEach((link) => {
    link.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab");

      // Remove active class from all tabs
      tabLinks.forEach((t) => t.classList.remove("active"));
      tabPanes.forEach((p) => p.classList.remove("active"));

      // Add active class to clicked tab
      this.classList.add("active");
      document.getElementById(tabId).classList.add("active");
    });
  });

  // Add to cart button
  const addToCartBtn = document.querySelector(".add-to-cart");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", function () {
      const quantity = parseInt(quantityInput.value);
      alert(`Added ${quantity} item(s) to cart!`);
      // In a real app, this would add the product to the cart
    });
  }
}

// Initialize cart page functionality
function initCart() {
  // Quantity selectors in cart
  const quantityButtons = document.querySelectorAll(".quantity-btn");

  quantityButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const input = this.parentElement.querySelector("input");
      let value = parseInt(input.value);

      if (this.textContent === "-" && value > 1) {
        input.value = value - 1;
        updateCartItemTotal(this.closest(".cart-item"));
      } else if (this.textContent === "+" && value < 10) {
        input.value = value + 1;
        updateCartItemTotal(this.closest(".cart-item"));
      }

      updateCartSummary();
    });
  });

  // Delete item buttons
  const deleteButtons = document
    .querySelectorAll(".item-actions .fa-trash")
    .forEach((icon) => {
      icon.addEventListener("click", function () {
        const item = this.closest(".cart-item");
        item.style.opacity = "0";
        setTimeout(() => {
          item.remove();
          updateCartSummary();
        }, 300);
      });
    });

  // Move to wishlist buttons
  const wishlistButtons = document
    .querySelectorAll(".item-actions .fa-heart")
    .forEach((icon) => {
      icon.addEventListener("click", function () {
        const item = this.closest(".cart-item");
        alert("Item moved to wishlist!");
        item.style.opacity = "0";
        setTimeout(() => {
          item.remove();
          updateCartSummary();
        }, 300);
      });
    });

  // Update cart item total
  function updateCartItemTotal(item) {
    const price = parseFloat(
      item.querySelector(".item-price").textContent.replace("$", "")
    );
    const quantity = parseInt(item.querySelector("input").value);
    const totalElement = item.querySelector(".item-total");

    totalElement.textContent = "$" + (price * quantity).toFixed(2);
  }

  // Update cart summary
  function updateCartSummary() {
    const items = document.querySelectorAll(".cart-item");
    let subtotal = 0;

    items.forEach((item) => {
      const itemTotal = parseFloat(
        item.querySelector(".item-total").textContent.replace("$", "")
      );
      subtotal += itemTotal;
    });

    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    document.querySelector(
      ".summary-line:nth-child(1) span:last-child"
    ).textContent = "$" + subtotal.toFixed(2);
    document.querySelector(
      ".summary-line:nth-child(3) span:last-child"
    ).textContent = "$" + tax.toFixed(2);
    document.querySelector(".summary-line.total span:last-child").textContent =
      "$" + total.toFixed(2);

    // Update cart count in header
    document.querySelector(".cart-count").textContent = items.length;
  }

  // Initialize cart summary
  updateCartSummary();
}
