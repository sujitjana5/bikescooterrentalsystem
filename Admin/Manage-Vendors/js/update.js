// ====================================
// Vendor Image Preview
// ====================================

const vendorImage = document.getElementById("vendorImage");
const previewImage = document.getElementById("previewImage");

vendorImage.addEventListener("change", function () {
  const file = this.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      previewImage.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }
});

// ====================================
// Update Vendor
// ====================================

const form = document.getElementById("updateVendorForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Vendor Updated Successfully!");

  window.location.href = "manage-vendor.html";
});

// ====================================
// Reset Form
// ====================================

document.querySelector(".reset-btn").addEventListener("click", function () {
  if (confirm("Do you want to reset all changes?")) {
    document.getElementById("updateVendorForm").reset();
  }
});

// ====================================
// Back Button
// ====================================

document.querySelector(".edit-btn").addEventListener("click", function () {
  if (confirm("Return to Manage Vendor page?")) {
    window.location.href = "manage-vendor.html";
  }
});
