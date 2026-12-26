// =========================================
// USER DASHBOARD JAVASCRIPT
// =========================================

// =========================================
// DEMO USER DATA
// =========================================

const users = {
  U001: {
    userId: "U001",
    name: "Rahul Das",
    email: "rahul@gmail.com",
    phone: "9876543210",
    image: "https://i.pravatar.cc/100?img=32",
  },

  U002: {
    userId: "U002",
    name: "Amit Roy",
    email: "amit@gmail.com",
    phone: "9876543211",
    image: "https://i.pravatar.cc/100?img=12",
  },

  U003: {
    userId: "U003",
    name: "Sneha Paul",
    email: "sneha@gmail.com",
    phone: "9876543212",
    image: "https://i.pravatar.cc/100?img=47",
  },
};

// =========================================
// GET LOGGED-IN USER
// =========================================

function getUserSession() {
  let userSession = sessionStorage.getItem("userSession");

  if (userSession) {
    try {
      return JSON.parse(userSession);
    } catch (error) {
      console.error("Invalid session data");
    }
  }

  userSession = localStorage.getItem("userSession");

  if (userSession) {
    try {
      return JSON.parse(userSession);
    } catch (error) {
      console.error("Invalid local storage data");
    }
  }

  // Default user for frontend testing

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

  // User name

  const sidebarUserName = document.getElementById("sidebarUserName");

  if (sidebarUserName) {
    sidebarUserName.textContent = user.name;
  }

  // User ID

  const sidebarUserId = document.getElementById("sidebarUserId");

  if (sidebarUserId) {
    sidebarUserId.textContent = "User ID : " + user.userId;
  }

  // Header name

  const headerUserName = document.getElementById("headerUserName");

  if (headerUserName) {
    headerUserName.textContent = user.name;
  }

  // Welcome name

  const welcomeUserName = document.getElementById("welcomeUserName");

  if (welcomeUserName) {
    const firstName = user.name.split(" ")[0];

    welcomeUserName.textContent = firstName;
  }

  // Sidebar image

  const sidebarUserImage = document.getElementById("sidebarUserImage");

  if (sidebarUserImage) {
    sidebarUserImage.src = user.image;
  }

  // Header image

  const headerUserImage = document.getElementById("headerUserImage");

  if (headerUserImage) {
    headerUserImage.src = user.image;
  }

  // Image fallback

  if (sidebarUserImage) {
    sidebarUserImage.onerror = function () {
      this.src = "https://i.pravatar.cc/100?img=32";
    };
  }

  if (headerUserImage) {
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
// GREETING
// =========================================

function loadGreeting() {
  const greeting = document.querySelector(".welcome-banner h1");

  if (!greeting) {
    return;
  }

  const hour = new Date().getHours();

  let greetingText;

  if (hour < 12) {
    greetingText = "Good Morning,";
  } else if (hour < 17) {
    greetingText = "Good Afternoon,";
  } else {
    greetingText = "Good Evening,";
  }

  const textNode = greeting.childNodes[0];

  if (textNode) {
    textNode.textContent = greetingText + " ";
  }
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

  // Close sidebar when clicking outside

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

  // Close sidebar after selecting menu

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
// SEARCH BIKES AND BOOKINGS
// =========================================

function setupDashboardSearch() {
  const searchInput = document.getElementById("dashboardSearch");

  if (!searchInput) {
    return;
  }

  searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase().trim();

    // Search bike cards

    const bikeCards = document.querySelectorAll(".bike-card");

    bikeCards.forEach(function (card) {
      const cardText = card.textContent.toLowerCase();

      if (cardText.includes(searchText)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

    // Search booking rows

    const bookingRows = document.querySelectorAll("#bookingTableBody tr");

    bookingRows.forEach(function (row) {
      const rowText = row.textContent.toLowerCase();

      if (rowText.includes(searchText)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });
}

// =========================================
// CHECK AVAILABILITY
// =========================================

function setupAvailabilityButton() {
  const button = document.getElementById("checkAvailabilityBtn");

  if (!button) {
    return;
  }

  button.addEventListener("click", function () {
    const location = document.getElementById("pickupLocation").value;

    const bikeType = document.getElementById("bikeType").value;

    const pickupDate = document.getElementById("pickupDate").value;

    const returnDate = document.getElementById("returnDate").value;

    // Validate location

    if (!location) {
      alert("Please select pickup location.");

      return;
    }

    // Validate pickup date

    if (!pickupDate) {
      alert("Please select pickup date.");

      return;
    }

    // Validate return date

    if (!returnDate) {
      alert("Please select return date.");

      return;
    }

    // Convert dates

    const pickup = new Date(pickupDate);

    const returnDay = new Date(returnDate);

    // Return date validation

    if (returnDay < pickup) {
      alert("Return date cannot be before pickup date.");

      return;
    }

    // Create URL parameters

    const params = new URLSearchParams();

    params.set("location", location);

    if (bikeType) {
      params.set("type", bikeType);
    }

    params.set("pickup", pickupDate);

    params.set("return", returnDate);

    // Open availability page

    window.location.href =
      "../Check-Availability/bike-availability.html?" + params.toString();
  });
}

// =========================================
// SET MINIMUM DATE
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

  // When pickup date changes,
  // return date cannot be earlier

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
// LOGOUT CONFIRMATION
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
// RESIZE HANDLER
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
// BOOK NOW BUTTONS
// =========================================

function setupBookButtons() {
  const bookButtons = document.querySelectorAll(".book-btn");

  bookButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const pickupDate = document.getElementById("pickupDate").value;

      const returnDate = document.getElementById("returnDate").value;

      // If dates are selected,
      // add them to booking URL

      if (pickupDate && returnDate) {
        const url = new URL(button.href, window.location.origin);

        url.searchParams.set("pickup", pickupDate);

        url.searchParams.set("return", returnDate);

        button.href = url.toString();
      }
    });
  });
}

// =========================================
// INITIALIZE DASHBOARD
// =========================================

document.addEventListener("DOMContentLoaded", function () {
  loadUser();

  loadCurrentDate();

  loadGreeting();

  setupMobileMenu();

  setupNotification();

  setupProfileMenu();

  setupDashboardSearch();

  setupAvailabilityButton();

  setupDateInputs();

  setupLogout();

  setupResize();

  setupBookButtons();
});
