// Cart-specific functionality
document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector(".shopping-cart")) {
    initCart();
  }

  // Add to cart buttons throughout the site
  const addToCartButtons = document.querySelectorAll(".btn-primary");
  addToCartButtons.forEach((button) => {
    if (button.textContent.includes("Add to Cart")) {
      button.addEventListener("click", function (e) {
        e.preventDefault();
        addToCart(this);
      });
    }
  });
});

// Add to cart function
function addToCart(button) {
  const productCard = button.closest(".product-card");
  const productName = productCard.querySelector(".product-title").textContent;
  const productPrice = productCard.querySelector(".product-price").textContent;

  // Show confirmation
  alert(`Added ${productName} to cart!`);

  // Update cart count
  const cartCount = document.querySelector(".cart-count");
  if (cartCount) {
    let count = parseInt(cartCount.textContent);
    cartCount.textContent = count + 1;
  }
}

// Initialize cart page
function initCart() {
  // Same functionality as in products.js
  // This would be expanded for a complete implementation
  console.log("Cart page initialized");
}
