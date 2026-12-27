// =========================================================
// VENDOR - CURRENT BOOKINGS JAVASCRIPT
// =========================================================

// =========================================================
// 1. GET ELEMENTS
// =========================================================

const bookingSearch = document.getElementById("bookingSearch");

const statusFilter = document.getElementById("statusFilter");

const bikeFilter = document.getElementById("bikeFilter");

const clearFilters = document.getElementById("clearFilters");

const bookingTableBody = document.getElementById("bookingTableBody");

const bookingCount = document.getElementById("bookingCount");

const totalBookings = document.getElementById("totalBookings");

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

  const selectedBike = bikeFilter ? bikeFilter.value.toLowerCase() : "all";

  const rows = getBookingRows();

  let visibleCount = 0;

  rows.forEach(function (row) {
    const rowText = row.textContent.toLowerCase();

    const rowStatus = row.dataset.status
      ? row.dataset.status.toLowerCase()
      : "";

    const rowBike = row.dataset.bike ? row.dataset.bike.toLowerCase() : "";

    // Search

    const matchesSearch = searchValue === "" || rowText.includes(searchValue);

    // Status

    const matchesStatus =
      selectedStatus === "all" || rowStatus === selectedStatus;

    // Bike

    const matchesBike = selectedBike === "all" || rowBike === selectedBike;

    // Final result

    if (matchesSearch && matchesStatus && matchesBike) {
      row.style.display = "";

      visibleCount++;
    } else {
      row.style.display = "none";
    }
  });

  // =======================================================
  // NO RESULTS
  // =======================================================

  if (noBookings) {
    if (visibleCount === 0) {
      noBookings.style.display = "";
    } else {
      noBookings.style.display = "none";
    }
  }

  // =======================================================
  // UPDATE BOOKING COUNT
  // =======================================================

  if (bookingCount) {
    if (visibleCount === 1) {
      bookingCount.textContent = "Showing 1 current booking";
    } else {
      bookingCount.textContent = `Showing ${visibleCount} current bookings`;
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
// 6. BIKE FILTER
// =========================================================

if (bikeFilter) {
  bikeFilter.addEventListener("change", function () {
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

    // Reset bike

    if (bikeFilter) {
      bikeFilter.value = "all";
    }

    // Apply filters

    filterBookings();
  });
}

// =========================================================
// 8. VIEW DETAILS BUTTON
// =========================================================

const viewButtons = document.querySelectorAll(".view-details-btn");

viewButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Normal link navigation is allowed.

    console.log("Opening booking details...");
  });
});

// =========================================================
// 9. INITIAL LOAD
// =========================================================

filterBookings();

// =========================================================
// 10. CONSOLE MESSAGE
// =========================================================

console.log("Vendor Current Bookings loaded successfully.");
