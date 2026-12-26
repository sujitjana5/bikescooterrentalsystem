// ===================================
// Delete Vendor
// ===================================

const deleteBtn = document.getElementById("deleteBtn");

deleteBtn.addEventListener("click", function () {
  let confirmDelete = confirm("Are you sure you want to delete this vendor?");

  if (confirmDelete) {
    alert("Vendor Deleted Successfully!");

    window.location.href = "manage-vendor.html";
  }
});

// ===================================
// Cancel Button
// ===================================

const cancelBtn = document.getElementById("cancelBtn");

cancelBtn.addEventListener("click", function () {
  let cancelDelete = confirm("Do you want to cancel?");

  if (cancelDelete) {
    window.location.href = "manage-vendor.html";
  }
});

// ===================================
// Back Button
// ===================================

const backBtn = document.querySelector(".delete-btn");

backBtn.addEventListener("click", function () {
  window.location.href = "manage-vendor.html";
});
