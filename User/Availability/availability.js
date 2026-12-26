// =========================================
// BIKE AVAILABILITY JAVASCRIPT
// =========================================

// =========================================
// DEMO USER DATA
// =========================================

const users = {
  U001: {
    userId: "U001",
    name: "Rahul Das",
    image: "https://i.pravatar.cc/100?img=32",
  },

  U002: {
    userId: "U002",
    name: "Amit Roy",
    image: "https://i.pravatar.cc/100?img=12",
  },

  U003: {
    userId: "U003",
    name: "Sneha Paul",
    image: "https://i.pravatar.cc/100?img=47",
  },
};

// =========================================
// GET USER SESSION
// =========================================

function getUserSession() {
  let session = sessionStorage.getItem("userSession");

  if (session) {
    try {
      return JSON.parse(session);
    } catch (error) {
      console.error("Invalid session data");
    }
  }

  session = localStorage.getItem("userSession");

  if (session) {
    try {
      return JSON.parse(session);
    } catch (error) {
      console.error("Invalid local storage data");
    }
  }

  // Demo user for frontend testing

  return {
    userId: "U001",
    userName: "Rahul Das",
  };
}

// =========================================
// LOAD USER INFORMATION
// =========================================

function loadUser() {
  const session = getUserSession();

  const userId = session.userId || "U001";

  const user = users[userId] || users.U001;

  // Sidebar name

  const sidebarUserName = document.getElementById("sidebarUserName");

  if (sidebarUserName) {
    sidebarUserName.textContent = user.name;
  }

  // Sidebar ID

  const sidebarUserId = document.getElementById("sidebarUserId");

  if (sidebarUserId) {
    sidebarUserId.textContent = "User ID : " + user.userId;
  }

  // Header name

  const headerUserName = document.getElementById("headerUserName");

  if (headerUserName) {
    headerUserName.textContent = user.name;
  }

  // Sidebar image

  const sidebarUserImage = document.getElementById("sidebarUserImage");

  if (sidebarUserImage) {
    sidebarUserImage.src = user.image;

    sidebarUserImage.onerror = function () {
      this.src = "https://i.pravatar.cc/100?img=32";
    };
  }

  // Header image

  const headerUserImage = document.getElementById("headerUserImage");

  if (headerUserImage) {
    headerUserImage.src = user.image;

    headerUserImage.onerror = function () {
      this.src = "https://i.pravatar.cc/100?img=32";
    };
  }
}

// =========================================
// CURRENT DATE
// =========================================

function loadCurrentDate() {
  const currentDate = document.getElementById("currentDate");

  if (!currentDate) {
    return;
  }

  const today = new Date();

  currentDate.textContent = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

// =========================================
// MOBILE SIDEBAR
// =========================================

function setupMobileMenu() {
  const menuBtn = document.getElementById("menuBtn");

  const sidebar = document.getElementById("sidebar");

  if (!menuBtn || !sidebar) {
    return;
  }

  menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("show");
  });

  // Close when clicking outside

  document.addEventListener("click", function (event) {
    if (
      window.innerWidth <= 950 &&
      sidebar.classList.contains("show") &&
      !sidebar.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      sidebar.classList.remove("show");
    }
  });

  // Close after clicking menu item

  const menuLinks = document.querySelectorAll(".sidebar-menu a");

  menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 950) {
        sidebar.classList.remove("show");
      }
    });
  });
}

// =========================================
// NOTIFICATION
// =========================================

function setupNotification() {
  const notificationBtn = document.getElementById("notificationBtn");

  if (!notificationBtn) {
    return;
  }

  notificationBtn.addEventListener("click", function () {
    alert("You have 2 notifications.");
  });
}

// =========================================
// PROFILE MENU
// =========================================

function setupProfileMenu() {
  const profileMenu = document.getElementById("profileMenu");

  if (!profileMenu) {
    return;
  }

  profileMenu.addEventListener("click", function () {
    window.location.href = "../Profile/profile.html";
  });
}

// =========================================
// GET URL PARAMETERS
// =========================================

function loadURLParameters() {
  const params = new URLSearchParams(window.location.search);

  const location = params.get("location");

  const type = params.get("type");

  const pickup = params.get("pickup");

  const returnDate = params.get("return");

  const pickupLocation = document.getElementById("pickupLocation");

  const bikeType = document.getElementById("bikeType");

  const pickupDate = document.getElementById("pickupDate");

  const returnDateInput = document.getElementById("returnDate");

  if (location && pickupLocation) {
    pickupLocation.value = location;
  }

  if (type && bikeType) {
    bikeType.value = type;
  }

  if (pickup && pickupDate) {
    pickupDate.value = pickup;
  }

  if (returnDate && returnDateInput) {
    returnDateInput.value = returnDate;
  }
}

// =========================================
// DATE SETUP
// =========================================

function setupDateInputs() {
  const pickupDate = document.getElementById("pickupDate");

  const returnDate = document.getElementById("returnDate");

  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  const todayString = `${year}-${month}-${day}`;

  if (pickupDate) {
    pickupDate.min = todayString;
  }

  if (returnDate) {
    returnDate.min = todayString;
  }

  // Pickup date changes

  if (pickupDate && returnDate) {
    pickupDate.addEventListener("change", function () {
      returnDate.min = this.value;

      if (returnDate.value && returnDate.value < this.value) {
        returnDate.value = this.value;
      }
    });
  }
}

// =========================================
// GET BIKE CARDS
// =========================================

function getBikeCards() {
  return Array.from(document.querySelectorAll(".bike-card"));
}

// =========================================
// FILTER BIKES
// =========================================

function filterBikes() {
  const searchInput = document.getElementById("bikeSearch");

  const locationSelect = document.getElementById("pickupLocation");

  const typeSelect = document.getElementById("bikeType");

  const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";

  const selectedLocation = locationSelect ? locationSelect.value : "";

  const selectedType = typeSelect ? typeSelect.value : "";

  const cards = getBikeCards();

  let visibleCount = 0;

  cards.forEach(function (card) {
    const name = (card.dataset.name || "").toLowerCase();

    const brand = (card.dataset.brand || "").toLowerCase();

    const type = card.dataset.type || "";

    const location = card.dataset.location || "";

    const matchesSearch =
      !searchText || name.includes(searchText) || brand.includes(searchText);

    const matchesLocation = !selectedLocation || location === selectedLocation;

    const matchesType = !selectedType || type === selectedType;

    const shouldShow = matchesSearch && matchesLocation && matchesType;

    if (shouldShow) {
      card.style.display = "";

      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  updateResultCount(visibleCount);

  showNoResults(visibleCount);
}

// =========================================
// SEARCH BUTTON
// =========================================

function setupSearchButton() {
  const searchBtn = document.getElementById("searchBtn");

  if (!searchBtn) {
    return;
  }

  searchBtn.addEventListener("click", function () {
    const location = document.getElementById("pickupLocation").value;

    const pickupDate = document.getElementById("pickupDate").value;

    const returnDate = document.getElementById("returnDate").value;

    // Location validation

    if (!location) {
      alert("Please select pickup location.");

      return;
    }

    // Pickup date validation

    if (!pickupDate) {
      alert("Please select pickup date.");

      return;
    }

    // Return date validation

    if (!returnDate) {
      alert("Please select return date.");

      return;
    }

    // Date comparison

    const pickup = new Date(pickupDate);

    const returnDay = new Date(returnDate);

    if (returnDay < pickup) {
      alert("Return date cannot be before pickup date.");

      return;
    }

    // Filter bikes

    filterBikes();
  });
}

// =========================================
// LIVE BIKE SEARCH
// =========================================

function setupBikeSearch() {
  const searchInput = document.getElementById("bikeSearch");

  if (!searchInput) {
    return;
  }

  searchInput.addEventListener("input", function () {
    filterBikes();
  });
}

// =========================================
// LOCATION FILTER
// =========================================

function setupLocationFilter() {
  const locationSelect = document.getElementById("pickupLocation");

  if (!locationSelect) {
    return;
  }

  locationSelect.addEventListener("change", function () {
    filterBikes();
  });
}

// =========================================
// BIKE TYPE FILTER
// =========================================

function setupBikeTypeFilter() {
  const typeSelect = document.getElementById("bikeType");

  if (!typeSelect) {
    return;
  }

  typeSelect.addEventListener("change", function () {
    filterBikes();
  });
}

// =========================================
// RESULT COUNT
// =========================================

function updateResultCount(count) {
  const resultCount = document.getElementById("resultCount");

  if (!resultCount) {
    return;
  }

  if (count === 1) {
    resultCount.textContent = "1 bike available";
  } else {
    resultCount.textContent = count + " bikes available";
  }
}

// =========================================
// NO RESULTS
// =========================================

function showNoResults(count) {
  const noResults = document.getElementById("noResults");

  if (!noResults) {
    return;
  }

  if (count === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}

// =========================================
// SORT BIKES
// =========================================

function setupSorting() {
  const sortSelect = document.getElementById("sortBikes");

  const bikeGrid = document.getElementById("bikeGrid");

  if (!sortSelect || !bikeGrid) {
    return;
  }

  sortSelect.addEventListener("change", function () {
    const cards = getBikeCards();

    const sortValue = this.value;

    cards.sort(function (a, b) {
      const priceA = Number(a.dataset.price);

      const priceB = Number(b.dataset.price);

      const nameA = (a.dataset.name || "").toLowerCase();

      const nameB = (b.dataset.name || "").toLowerCase();

      if (sortValue === "low") {
        return priceA - priceB;
      }

      if (sortValue === "high") {
        return priceB - priceA;
      }

      if (sortValue === "name") {
        return nameA.localeCompare(nameB);
      }

      return 0;
    });

    cards.forEach(function (card) {
      bikeGrid.appendChild(card);
    });

    filterBikes();
  });
}

// =========================================
// BOOK NOW BUTTONS
// =========================================

function setupBookButtons() {
  const buttons = document.querySelectorAll(".book-btn");

  buttons.forEach(function (button) {
    button.addEventListener("click", function (event) {
      const pickupDate = document.getElementById("pickupDate").value;

      const returnDate = document.getElementById("returnDate").value;

      // Require dates before booking

      if (!pickupDate || !returnDate) {
        event.preventDefault();

        alert("Please select pickup and return dates before booking.");

        return;
      }

      // Validate dates

      const pickup = new Date(pickupDate);

      const returnDay = new Date(returnDate);

      if (returnDay < pickup) {
        event.preventDefault();

        alert("Return date cannot be before pickup date.");

        return;
      }

      // Add booking information to URL

      const url = new URL(button.href, window.location.origin);

      url.searchParams.set("pickup", pickupDate);

      url.searchParams.set("return", returnDate);

      const location = document.getElementById("pickupLocation").value;

      if (location) {
        url.searchParams.set("location", location);
      }

      button.href = url.toString();
    });
  });
}

// =========================================
// LOGOUT
// =========================================

function setupLogout() {
  const logoutLink = document.querySelector('a[href="../Logout.html"]');

  if (!logoutLink) {
    return;
  }

  logoutLink.addEventListener("click", function (event) {
    event.preventDefault();

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      window.location.href = "../Logout.html";
    }
  });
}

// =========================================
// RESIZE
// =========================================

function setupResize() {
  const sidebar = document.getElementById("sidebar");

  if (!sidebar) {
    return;
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 950) {
      sidebar.classList.remove("show");
    }
  });
}

// =========================================
// INITIALIZE
// =========================================

document.addEventListener("DOMContentLoaded", function () {
  loadUser();

  loadCurrentDate();

  setupMobileMenu();

  setupNotification();

  setupProfileMenu();

  loadURLParameters();

  setupDateInputs();

  setupSearchButton();

  setupBikeSearch();

  setupLocationFilter();

  setupBikeTypeFilter();

  setupSorting();

  setupBookButtons();

  setupLogout();

  setupResize();

  // Apply URL filters on page load

  filterBikes();
});
