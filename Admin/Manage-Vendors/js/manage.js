// ==============================
// Manage Vendor JavaScript
// ==============================

// Search Vendor by ID or Vendor Name

const searchInput = document.getElementById("searchInput");
const vendorTable = document.getElementById("vendorTable");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toUpperCase();

  const rows = vendorTable.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    const vendorID = rows[i].cells[1].textContent.toUpperCase();

    const vendorName = rows[i].cells[2].textContent.toUpperCase();

    if (vendorID.indexOf(filter) > -1 || vendorName.indexOf(filter) > -1) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
});

// Search Button

document.getElementById("searchBtn").addEventListener("click", function () {
  searchInput.focus();
});

// add Vendor Button

document.querySelectorAll(".add-small").forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    window.location.href = "add-vendors.html";
  });
});
