/* =========================================================
   VENDOR PROFILE JAVASCRIPT
   Bike Rental System
========================================================= */

/* =========================================================
   1. VENDOR DATA
   Frontend demo data
========================================================= */

const vendors = {
  V001: {
    vendorId: "V001",
    vendorName: "Rahul Motors",
    ownerName: "Rahul Das",

    email: "rahul@gmail.com",
    phone: "9876543210",
    alternatePhone: "9876501234",

    city: "Mumbai",

    businessType: "Bike Rental Service",
    businessAddress: "Andheri East",
    businessCity: "Mumbai",
    businessState: "Maharashtra",
    businessPin: "400069",

    registrationDate: "15 January 2025",

    profileImage: "https://i.pravatar.cc/150?img=12",
  },

  V002: {
    vendorId: "V002",
    vendorName: "Amit Bike Rentals",
    ownerName: "Amit Roy",

    email: "amit@gmail.com",
    phone: "9876543211",
    alternatePhone: "9876501235",

    city: "Pune",

    businessType: "Bike Rental Service",
    businessAddress: "Kothrud",
    businessCity: "Pune",
    businessState: "Maharashtra",
    businessPin: "411038",

    registrationDate: "20 March 2025",

    profileImage: "https://i.pravatar.cc/150?img=13",
  },

  V003: {
    vendorId: "V003",
    vendorName: "Sneha Rentals",
    ownerName: "Sneha Paul",

    email: "sneha@gmail.com",
    phone: "9876543212",
    alternatePhone: "9876501236",

    city: "Bangalore",

    businessType: "Bike Rental Service",
    businessAddress: "Indiranagar",
    businessCity: "Bangalore",
    businessState: "Karnataka",
    businessPin: "560038",

    registrationDate: "10 June 2025",

    profileImage: "https://i.pravatar.cc/150?img=47",
  },
};

/* =========================================================
   2. GET LOGGED-IN VENDOR
========================================================= */

function getLoggedInVendor() {
  let session = sessionStorage.getItem("vendorSession");

  /*
     If sessionStorage does not contain
     vendor session, check localStorage.
  */

  if (!session) {
    session = localStorage.getItem("vendorSession");
  }

  /*
     If there is no session,
     use V001 for frontend testing.
  */

  if (!session) {
    console.log("No vendor session found. Loading V001 for testing.");

    return vendors.V001;
  }

  try {
    const sessionData = JSON.parse(session);

    const vendorId = sessionData.vendorId;

    if (vendors[vendorId]) {
      return vendors[vendorId];
    }

    console.log("Vendor ID not found. Loading V001.");

    return vendors.V001;
  } catch (error) {
    console.error("Invalid vendor session.", error);

    return vendors.V001;
  }
}

/* =========================================================
   3. SET TEXT
========================================================= */

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

/* =========================================================
   4. SET IMAGE
========================================================= */

function setImage(id, imageUrl) {
  const element = document.getElementById(id);

  if (element && imageUrl) {
    element.src = imageUrl;
  }
}

/* =========================================================
   5. LOAD VENDOR PROFILE
========================================================= */

function loadVendorProfile() {
  const vendor = getLoggedInVendor();

  if (!vendor) {
    console.error("Vendor information not available.");

    return;
  }

  /* =====================================================
     PROFILE HEADER
  ====================================================== */

  setText("vendorName", vendor.vendorName);

  setText("ownerName", "Owner: " + vendor.ownerName);

  setText("vendorId", vendor.vendorId);

  /* =====================================================
     PERSONAL INFORMATION
  ====================================================== */

  setText("profileOwnerName", vendor.ownerName);

  setText("profileEmail", vendor.email);

  setText("profilePhone", vendor.phone);

  setText("profileAlternatePhone", vendor.alternatePhone);

  setText("profileCity", vendor.city);

  /* =====================================================
     BUSINESS INFORMATION
  ====================================================== */

  setText("businessName", vendor.vendorName);

  setText("businessType", vendor.businessType);

  setText("businessAddress", vendor.businessAddress);

  setText("businessCity", vendor.businessCity);

  setText("businessState", vendor.businessState);

  setText("businessPin", vendor.businessPin);

  /* =====================================================
     ACCOUNT INFORMATION
  ====================================================== */

  setText("accountVendorId", vendor.vendorId);

  setText("registrationDate", vendor.registrationDate);

  setText("accountEmail", vendor.email);

  /* =====================================================
     PROFILE IMAGES
  ====================================================== */

  setImage("profileImage", vendor.profileImage);

  setImage("headerVendorImage", vendor.profileImage);

  setImage("sidebarVendorImage", vendor.profileImage);

  /* =====================================================
     SIDEBAR
  ====================================================== */

  setText("sidebarVendorName", vendor.vendorName);

  setText("sidebarVendorId", vendor.vendorId);

  /* =====================================================
     HEADER PROFILE
  ====================================================== */

  setText("headerVendorName", vendor.vendorName);

  console.log("Vendor profile loaded:", vendor.vendorName);
}

/* =========================================================
   6. CURRENT DATE
========================================================= */

function loadCurrentDate() {
  const currentDate = document.getElementById("currentDate");

  if (!currentDate) {
    return;
  }

  const today = new Date();

  const options = {
    day: "2-digit",
    month: "long",
    year: "numeric",
  };

  currentDate.textContent = today.toLocaleDateString("en-IN", options);
}

/* =========================================================
   7. LAST LOGIN
========================================================= */

function loadLastLogin() {
  const lastLogin = document.getElementById("lastLogin");

  if (!lastLogin) {
    return;
  }

  const now = new Date();

  const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };

  lastLogin.textContent = now.toLocaleDateString("en-IN", options);
}

/* =========================================================
   8. NOTIFICATION
========================================================= */

function setupNotification() {
  const notification = document.querySelector(".notification");

  if (!notification) {
    return;
  }

  notification.addEventListener("click", function () {
    alert("You have 3 new notifications.");
  });
}

/* =========================================================
   9. PROFILE MENU
========================================================= */

function setupProfileMenu() {
  const profileMenu = document.querySelector(".profile-menu");

  if (!profileMenu) {
    return;
  }

  profileMenu.addEventListener("click", function () {
    console.log("Vendor profile menu clicked.");
  });
}

/* =========================================================
   10. EDIT PROFILE BUTTON
========================================================= */

function setupEditProfile() {
  const editButton = document.querySelector(".edit-profile-btn");

  if (!editButton) {
    return;
  }

  editButton.addEventListener("click", function () {
    console.log("Opening Edit Profile page.");
  });
}



/* =========================================================
   12. LOGOUT
========================================================= */

function setupLogout() {
  const logoutLinks = document.querySelectorAll('a[href="../Logout.html"]');

  logoutLinks.forEach(function (logoutLink) {
    logoutLink.addEventListener("click", function (event) {
      const confirmLogout = confirm("Are you sure you want to logout?");

      if (!confirmLogout) {
        event.preventDefault();

        return;
      }

      /*
             Clear frontend sessions
             after logout confirmation.
          */

      sessionStorage.removeItem("vendorSession");

      localStorage.removeItem("vendorSession");
    });
  });
}

/* =========================================================
   13. IMAGE ERROR HANDLING
========================================================= */

function setupImageErrorHandling() {
  const images = document.querySelectorAll("img");

  images.forEach(function (image) {
    image.addEventListener("error", function () {
      /*
             Default image if the
             vendor image cannot load.
          */

      image.src = "https://i.pravatar.cc/150?img=12";
    });
  });
}

/* =========================================================
   14. PAGE LOAD
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  loadVendorProfile();

  loadCurrentDate();

  loadLastLogin();

  setupNotification();

  setupProfileMenu();

  setupEditProfile();

  setupChangePassword();

  setupLogout();

  setupImageErrorHandling();

  console.log("Vendor Profile page loaded successfully.");
});
