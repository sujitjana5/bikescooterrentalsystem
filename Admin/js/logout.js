// =====================================
// Admin Logout
// =====================================

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {
  alert("You have been logged out successfully.");

  // Redirect to Admin Login Page
  window.location.href = "admin-login.html";
});

// =====================================
// Cancel Logout
// =====================================

const cancelBtn = document.getElementById("cancelBtn");

cancelBtn.addEventListener("click", function () {
  // Return to Dashboard
  window.location.href = "dashboard.html";
});
