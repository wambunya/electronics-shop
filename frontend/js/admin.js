// Admin Dashboard Functionality

// Tab Navigation
document.addEventListener("DOMContentLoaded", function () {
  // Navigation tabs
  const navLinks = document.querySelectorAll(".admin-nav a");
  const sections = document.querySelectorAll(".dashboard-section");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all links
      navLinks.forEach((navLink) => navLink.classList.remove("active"));

      // Add active class to clicked link
      this.classList.add("active");

      // Hide all sections
      sections.forEach((section) => (section.style.display = "none"));

      // Show the target section
      const targetId = this.getAttribute("href").substring(1);
      document.getElementById(targetId).style.display = "block";
    });
  });

  // Add Product Modal (simplified)
  const addProductBtn = document.getElementById("add-product-btn");
  if (addProductBtn) {
    addProductBtn.addEventListener("click", function () {
      alert("Add product functionality would open a modal form here.");
      // In a real implementation, this would open a modal with a product form
    });
  }

  // Initialize charts (simulated)
  initializeCharts();
});

// Simulated chart initialization
function initializeCharts() {
  console.log("Charts would be initialized here with a library like Chart.js");

  // Example of what chart initialization might look like:
  /*
    const salesCtx = document.getElementById('sales-chart').getContext('2d');
    const salesChart = new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Sales ($)',
                data: [12000, 19000, 15000, 22000, 18000, 24500],
                borderColor: '#2563eb',
                tension: 0.1
            }]
        },
        options: {
            responsive: true
        }
    });
    */
}

// Simulated data loading
function loadDashboardData() {
  console.log("Loading dashboard data from API...");

  // In a real implementation, this would fetch data from your backend API
  /*
    fetch('/api/dashboard/stats')
        .then(response => response.json())
        .then(data => {
            updateDashboardStats(data);
        })
        .catch(error => {
            console.error('Error loading dashboard data:', error);
        });
    */
}

function updateDashboardStats(data) {
  // This would update the dashboard with real data
  console.log("Updating dashboard with data:", data);
}
