// ================================
// Vendor Image Preview
// ================================

const imageInput = document.getElementById("vendorImage");
const previewImage = document.getElementById("previewImage");

imageInput.addEventListener("change", function () {
  const file = this.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      previewImage.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }
});

// ================================
// Save Vendor
// ================================

const form = document.getElementById("vendorForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Password and Confirm Password do not match!");

    return;
  }

  alert("Vendor Added Successfully!");

  window.location.href = "manage-vendor.html";
});
