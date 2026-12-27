/* =========================================================
   VENDOR DASHBOARD JAVASCRIPT
   Bike Rental System
========================================================= */

/* =========================================================
   1. MOBILE SIDEBAR
========================================================= */

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("show");
  });
}

/* Close sidebar when clicking outside on mobile */

document.addEventListener("click", function (event) {
  if (!sidebar || !menuBtn) {
    return;
  }

  if (window.innerWidth > 850) {
    return;
  }

  const clickedInsideSidebar = sidebar.contains(event.target);

  const clickedMenuButton = menuBtn.contains(event.target);

  if (!clickedInsideSidebar && !clickedMenuButton) {
    sidebar.classList.remove("show");
  }
});

/* =========================================================
   2. CURRENT DATE
========================================================= */

const currentDate = document.getElementById("currentDate");

if (currentDate) {
  const today = new Date();

  const options = {
    day: "2-digit",
    month: "long",
    year: "numeric",
  };

  currentDate.textContent = today.toLocaleDateString("en-IN", options);
}

/* =========================================================
   3. SEARCH
========================================================= */

const searchInput = document.getElementById("dashboardSearch");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase().trim();

    /* Search bike rows */

    const bikeRows = document.querySelectorAll(".bike-table tbody tr");

    bikeRows.forEach(function (row) {
      const rowText = row.textContent.toLowerCase();

      if (rowText.includes(searchValue)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });

    /* Search booking rows */

    const bookingRows = document.querySelectorAll(".booking-table tbody tr");

    bookingRows.forEach(function (row) {
      const rowText = row.textContent.toLowerCase();

      if (rowText.includes(searchValue)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });
}

/* =========================================================
   4. NOTIFICATION
========================================================= */

const notification = document.querySelector(".notification");

if (notification) {
  notification.addEventListener("click", function () {
    alert("You have 3 new notifications.");
  });
}

/* =========================================================
   5. PROFILE MENU
========================================================= */

const profileMenu = document.querySelector(".profile-menu");

if (profileMenu) {
  profileMenu.addEventListener("click", function () {
    window.location.href = "Profile/profile.html";
  });
}

/* =========================================================
   6. VIEW BUTTONS
========================================================= */

const tableActionButtons = document.querySelectorAll(".table-action");

tableActionButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log("Opening bike management page.");
  });
});

const bookingViewButtons = document.querySelectorAll(".booking-view-btn");

bookingViewButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log("Opening booking details.");
  });
});

/* =========================================================
   7. LOGOUT CONFIRMATION
========================================================= */

const logoutLinks = document.querySelectorAll('a[href="Logout.html"]');

logoutLinks.forEach(function (logoutLink) {
  logoutLink.addEventListener("click", function (event) {
    const confirmLogout = confirm("Are you sure you want to logout?");

    if (!confirmLogout) {
      event.preventDefault();
    }
  });
});

/* =========================================================
   8. WINDOW RESIZE
========================================================= */

window.addEventListener("resize", function () {
  if (window.innerWidth > 850 && sidebar) {
    sidebar.classList.remove("show");
  }
});

/* =========================================================
   9. LOAD VENDOR INFORMATION
   Frontend demo
========================================================= */

const vendors = {
  V001: {
    vendorName: "Rahul Motors",
    vendorId: "V001",
    image: "https://i.pravatar.cc/100?img=12",
  },

  V002: {
    vendorName: "Amit Bike Rentals",
    vendorId: "V002",
    image: "https://i.pravatar.cc/100?img=13",
  },

  V003: {
    vendorName: "Sneha Rentals",
    vendorId: "V003",
    image: "https://i.pravatar.cc/100?img=47",
  },
};

/* Get vendor session */

function getVendorSession() {
  let session = sessionStorage.getItem("vendorSession");

  if (!session) {
    session = localStorage.getItem("vendorSession");
  }

  if (!session) {
    return null;
  }

  try {
    return JSON.parse(session);
  } catch (error) {
    console.error("Invalid vendor session.");

    return null;
  }
}

/* Load vendor */

function loadVendor() {
  const session = getVendorSession();

  /*
    If no session exists,
    use V001 for frontend testing.
  */

  const vendorId = session ? session.vendorId : "V001";

  const vendor = vendors[vendorId];

  if (!vendor) {
    console.error("Vendor not found.");

    return;
  }

  /* Vendor name */

  const dashboardVendorName = document.getElementById("dashboardVendorName");

  if (dashboardVendorName) {
    dashboardVendorName.textContent = vendor.vendorName;
  }

  const headerVendorName = document.getElementById("headerVendorName");

  if (headerVendorName) {
    headerVendorName.textContent = vendor.vendorName;
  }

  const sidebarVendorName = document.getElementById("sidebarVendorName");

  if (sidebarVendorName) {
    sidebarVendorName.textContent = vendor.vendorName;
  }

  /* Vendor ID */

  const sidebarVendorId = document.getElementById("sidebarVendorId");

  if (sidebarVendorId) {
    sidebarVendorId.textContent = vendor.vendorId;
  }

  /* Vendor images */

  const headerVendorImage = document.getElementById("headerVendorImage");

  if (headerVendorImage) {
    headerVendorImage.src = vendor.image;
  }

  const sidebarVendorImage = document.getElementById("sidebarVendorImage");

  if (sidebarVendorImage) {
    sidebarVendorImage.src = vendor.image;
  }
}

/* =========================================================
   10. GREETING
========================================================= */

function loadGreeting() {
  const greeting = document.getElementById("greeting");

  if (!greeting) {
    return;
  }

  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = "Good Morning";
  } else if (hour < 17) {
    greeting.textContent = "Good Afternoon";
  } else {
    greeting.textContent = "Good Evening";
  }
}

/* =========================================================
   11. IMAGE ERROR HANDLING
========================================================= */

const vendorImages = document.querySelectorAll(
  "#sidebarVendorImage, #headerVendorImage",
);

vendorImages.forEach(function (image) {
  image.addEventListener("error", function () {
    image.src = "https://i.pravatar.cc/100?img=12";
  });
});

/* =========================================================
   12. PAGE LOAD
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  loadVendor();

  loadGreeting();

  console.log("Vendor Dashboard loaded successfully.");
});
