// =========================================================
// ADMIN - VIEW BOOKINGS JAVASCRIPT
// =========================================================

// =========================================================
// 1. GET ELEMENTS
// =========================================================

const bookingSearch = document.getElementById("bookingSearch");

const statusFilter = document.getElementById("statusFilter");

const vendorFilter = document.getElementById("vendorFilter");

const clearFilters = document.getElementById("clearFilters");

const bookingTableBody = document.getElementById("bookingTableBody");

const bookingCount = document.getElementById("bookingCount");

const noBookings = document.getElementById("noBookings");

// =========================================================
// 2. GET BOOKING ROWS
// =========================================================

function getBookingRows() {
  if (!bookingTableBody) {
    return [];
  }

  return Array.from(bookingTableBody.querySelectorAll("tr[data-status]"));
}

// =========================================================
// 3. FILTER BOOKINGS
// =========================================================

function filterBookings() {
  const searchValue = bookingSearch
    ? bookingSearch.value.toLowerCase().trim()
    : "";

  const selectedStatus = statusFilter
    ? statusFilter.value.toLowerCase()
    : "all";

  const selectedVendor = vendorFilter
    ? vendorFilter.value.toLowerCase()
    : "all";

  const rows = getBookingRows();

  let visibleCount = 0;

  rows.forEach(function (row) {
    const rowText = row.textContent.toLowerCase();

    const rowStatus = row.dataset.status
      ? row.dataset.status.toLowerCase()
      : "";

    const rowVendor = row.dataset.vendor
      ? row.dataset.vendor.toLowerCase()
      : "";

    // Search condition

    const matchesSearch = searchValue === "" || rowText.includes(searchValue);

    // Status condition

    const matchesStatus =
      selectedStatus === "all" || rowStatus === selectedStatus;

    // Vendor condition

    const matchesVendor =
      selectedVendor === "all" || rowVendor === selectedVendor;

    // Final condition

    if (matchesSearch && matchesStatus && matchesVendor) {
      row.style.display = "";

      visibleCount++;
    } else {
      row.style.display = "none";
    }
  });

  // =====================================================
  // NO RESULTS MESSAGE
  // =====================================================

  if (noBookings) {
    if (visibleCount === 0) {
      noBookings.style.display = "";
    } else {
      noBookings.style.display = "none";
    }
  }

  // =====================================================
  // BOOKING COUNT
  // =====================================================

  if (bookingCount) {
    if (visibleCount === 1) {
      bookingCount.textContent = "Showing 1 booking";
    } else {
      bookingCount.textContent = `Showing ${visibleCount} bookings`;
    }
  }
}

// =========================================================
// 4. SEARCH
// =========================================================

if (bookingSearch) {
  bookingSearch.addEventListener("input", function () {
    filterBookings();
  });
}

// =========================================================
// 5. STATUS FILTER
// =========================================================

if (statusFilter) {
  statusFilter.addEventListener("change", function () {
    filterBookings();
  });
}

// =========================================================
// 6. VENDOR FILTER
// =========================================================

if (vendorFilter) {
  vendorFilter.addEventListener("change", function () {
    filterBookings();
  });
}

// =========================================================
// 7. CLEAR FILTERS
// =========================================================

if (clearFilters) {
  clearFilters.addEventListener("click", function () {
    // Clear search

    if (bookingSearch) {
      bookingSearch.value = "";
    }

    // Reset status

    if (statusFilter) {
      statusFilter.value = "all";
    }

    // Reset vendor

    if (vendorFilter) {
      vendorFilter.value = "all";
    }

    // Show all bookings

    filterBookings();
  });
}

// =========================================================
// 8. VIEW DETAILS BUTTONS
// =========================================================

const viewDetailsButtons = document.querySelectorAll(".view-details-btn");

viewDetailsButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Normal link navigation is allowed.

    console.log("Opening booking details...");
  });
});

// =========================================================
// 9. INITIAL LOAD
// =========================================================

filterBookings();

console.log("Admin View Bookings loaded successfully.");
