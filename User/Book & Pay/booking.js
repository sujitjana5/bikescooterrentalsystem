// =========================================================
// BOOKING PAGE JAVASCRIPT
// Bike & Scooter Rental System
// =========================================================

// =========================
// DEMO USER DATA
// =========================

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

// =========================
// DEMO BIKE DATA
// =========================

const bikes = {
  B001: {
    bikeId: "B001",
    name: "Yamaha R15",
    brand: "Yamaha",
    type: "Bike",
    location: "Mumbai",
    price: 600,
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
  },

  B002: {
    bikeId: "B002",
    name: "Duke 390",
    brand: "KTM",
    type: "Bike",
    location: "Mumbai",
    price: 900,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80",
  },

  B003: {
    bikeId: "B003",
    name: "Apache RTR 310",
    brand: "TVS",
    type: "Bike",
    location: "Mumbai",
    price: 550,
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=900&q=80",
  },

  B004: {
    bikeId: "B004",
    name: "Classic 350",
    brand: "Royal Enfield",
    type: "Bike",
    location: "Pune",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1558980664-10ea9a1c7f13?auto=format&fit=crop&w=900&q=80",
  },

  B005: {
    bikeId: "B005",
    name: "Activa 6G",
    brand: "Honda",
    type: "Scooter",
    location: "Kolkata",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1558980394-0c67cdb4f2f4?auto=format&fit=crop&w=900&q=80",
  },

  B006: {
    bikeId: "B006",
    name: "Access 125",
    brand: "Suzuki",
    type: "Scooter",
    location: "Bangalore",
    price: 500,
    image:
      "https://images.unsplash.com/photo-1558980664-7210a9e7f6f7?auto=format&fit=crop&w=900&q=80",
  },
};

// =========================
// SECURITY DEPOSIT
// =========================

const SECURITY_DEPOSIT = 500;

// =========================
// GET USER SESSION
// =========================

function getUserSession() {
  let session =
    sessionStorage.getItem("userSession") ||
    localStorage.getItem("userSession");

  if (session) {
    try {
      return JSON.parse(session);
    } catch (error) {
      console.log("Invalid user session.");
    }
  }

  // Default demo user
  return {
    userId: "U001",
    name: "Rahul Das",
    email: "rahul@gmail.com",
    phone: "9876543210",
  };
}

// =========================
// GET URL PARAMETERS
// =========================

function getURLParameters() {
  const params = new URLSearchParams(window.location.search);

  return {
    bike: params.get("bike") || "B001",
    pickup: params.get("pickup") || "",
    returnDate: params.get("return") || "",
    location: params.get("location") || "",
  };
}

// =========================
// LOAD USER INFORMATION
// =========================

function loadUser() {
  const session = getUserSession();

  const user = users[session.userId] || {
    userId: session.userId || "U001",
    name: session.name || "Rahul Das",
    email: session.email || "rahul@gmail.com",
    phone: session.phone || "9876543210",
    image: session.image || "https://i.pravatar.cc/100?img=32",
  };

  const headerUserName = document.getElementById("headerUserName");

  const headerUserImage = document.getElementById("headerUserImage");

  const customerName = document.getElementById("customerName");

  const customerEmail = document.getElementById("customerEmail");

  const customerPhone = document.getElementById("customerPhone");

  const customerId = document.getElementById("customerId");

  if (headerUserName) {
    headerUserName.textContent = user.name;
  }

  if (headerUserImage) {
    headerUserImage.src = user.image;
  }

  if (customerName) {
    customerName.value = user.name;
  }

  if (customerEmail) {
    customerEmail.value = user.email;
  }

  if (customerPhone) {
    customerPhone.value = user.phone;
  }

  if (customerId) {
    customerId.value = user.userId;
  }
}

// =========================
// LOAD CURRENT DATE
// =========================

function loadCurrentDate() {
  const currentDateElement = document.getElementById("currentDate");

  if (!currentDateElement) {
    return;
  }

  const today = new Date();

  const options = {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  currentDateElement.textContent = today.toLocaleDateString("en-IN", options);
}

// =========================
// FORMAT DATE
// =========================

function formatDate(dateString) {
  if (!dateString) {
    return "-";
  }

  const date = new Date(dateString + "T00:00:00");

  if (isNaN(date.getTime())) {
    return "-";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// =========================
// GET TODAY DATE
// =========================

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// =========================
// LOAD BIKE INFORMATION
// =========================

function loadBike() {
  const urlData = getURLParameters();

  const bike = bikes[urlData.bike] || bikes.B001;

  // Bike image
  const bikeImage = document.getElementById("bikeImage");

  if (bikeImage) {
    bikeImage.src = bike.image;
    bikeImage.alt = bike.name;
  }

  // Bike code
  const bikeCode = document.getElementById("bikeCode");

  if (bikeCode) {
    bikeCode.textContent = bike.bikeId;
  }

  // Bike name
  const bikeName = document.getElementById("bikeName");

  if (bikeName) {
    bikeName.textContent = bike.name;
  }

  // Bike brand
  const bikeBrand = document.getElementById("bikeBrand");

  if (bikeBrand) {
    bikeBrand.textContent = bike.brand;
  }

  // Bike price
  const bikePrice = document.getElementById("bikePrice");

  if (bikePrice) {
    bikePrice.textContent = `₹${bike.price.toLocaleString("en-IN")}`;
  }

  // Bike type
  const bikeType = document.getElementById("bikeType");

  if (bikeType) {
    bikeType.textContent = bike.type;
  }

  // Bike location
  const bikeLocation = document.getElementById("bikeLocation");

  if (bikeLocation) {
    bikeLocation.textContent = bike.location;
  }

  // Summary bike name
  const summaryBikeName = document.getElementById("summaryBikeName");

  if (summaryBikeName) {
    summaryBikeName.textContent = bike.name;
  }

  // Summary bike code
  const summaryBikeCode = document.getElementById("summaryBikeCode");

  if (summaryBikeCode) {
    summaryBikeCode.textContent = bike.bikeId;
  }

  // Summary price
  const summaryPrice = document.getElementById("summaryPrice");

  if (summaryPrice) {
    summaryPrice.textContent = `₹${bike.price.toLocaleString("en-IN")}`;
  }
}

// =========================
// LOAD RENTAL DETAILS
// =========================

function loadRentalDetails() {
  const urlData = getURLParameters();

  const pickupLocation = document.getElementById("pickupLocation");

  const pickupDate = document.getElementById("pickupDate");

  const returnDate = document.getElementById("returnDate");

  if (pickupLocation && urlData.location) {
    pickupLocation.value = urlData.location;
  }

  if (pickupDate && urlData.pickup) {
    pickupDate.value = urlData.pickup;
  }

  if (returnDate && urlData.returnDate) {
    returnDate.value = urlData.returnDate;
  }

  // If no location was provided,
  // use the selected bike location.
  if (pickupLocation && !pickupLocation.value) {
    const bike = bikes[urlData.bike] || bikes.B001;

    pickupLocation.value = bike.location;
  }
}

// =========================
// SET DATE LIMITS
// =========================

function setupDateInputs() {
  const pickupDate = document.getElementById("pickupDate");

  const returnDate = document.getElementById("returnDate");

  const today = getTodayDate();

  if (pickupDate) {
    pickupDate.min = today;

    pickupDate.addEventListener("change", function () {
      if (returnDate) {
        returnDate.min = pickupDate.value;

        if (returnDate.value && returnDate.value < pickupDate.value) {
          returnDate.value = pickupDate.value;
        }
      }

      calculateBooking();
    });
  }

  if (returnDate) {
    returnDate.min = today;

    returnDate.addEventListener("change", function () {
      calculateBooking();
    });
  }
}

// =========================
// CALCULATE RENTAL DAYS
// =========================

function calculateRentalDays(pickupDate, returnDate) {
  if (!pickupDate || !returnDate) {
    return 1;
  }

  const start = new Date(pickupDate + "T00:00:00");

  const end = new Date(returnDate + "T00:00:00");

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return 1;
  }

  const difference = end.getTime() - start.getTime();

  const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

  // Minimum one rental day
  return Math.max(days, 1);
}

// =========================
// UPDATE BOOKING CALCULATION
// =========================

function calculateBooking() {
  const urlData = getURLParameters();

  const bike = bikes[urlData.bike] || bikes.B001;

  const pickupDate = document.getElementById("pickupDate");

  const returnDate = document.getElementById("returnDate");

  const pickupValue = pickupDate ? pickupDate.value : "";

  const returnValue = returnDate ? returnDate.value : "";

  let rentalDays = 1;

  if (pickupValue && returnValue) {
    const start = new Date(pickupValue + "T00:00:00");

    const end = new Date(returnValue + "T00:00:00");

    if (end < start) {
      rentalDays = 1;
    } else {
      rentalDays = calculateRentalDays(pickupValue, returnValue);
    }
  }

  const rentalAmount = bike.price * rentalDays;

  const payableAmount = rentalAmount + SECURITY_DEPOSIT;

  // Rental days
  const rentalDaysElement = document.getElementById("rentalDays");

  if (rentalDaysElement) {
    rentalDaysElement.textContent =
      rentalDays === 1 ? "1 Day" : `${rentalDays} Days`;
  }

  // Pickup date
  const summaryPickup = document.getElementById("summaryPickup");

  if (summaryPickup) {
    summaryPickup.textContent = formatDate(pickupValue);
  }

  // Return date
  const summaryReturn = document.getElementById("summaryReturn");

  if (summaryReturn) {
    summaryReturn.textContent = formatDate(returnValue);
  }

  // Rental total
  const totalAmount = document.getElementById("totalAmount");

  if (totalAmount) {
    totalAmount.textContent = `₹${rentalAmount.toLocaleString("en-IN")}`;
  }

  // Payable now
  const payableElement = document.getElementById("payableAmount");

  if (payableElement) {
    payableElement.textContent = `₹${payableAmount.toLocaleString("en-IN")}`;
  }

  return {
    bike: bike,
    rentalDays: rentalDays,
    rentalAmount: rentalAmount,
    securityDeposit: SECURITY_DEPOSIT,
    payableAmount: payableAmount,
    pickupDate: pickupValue,
    returnDate: returnValue,
  };
}

// =========================
// VALIDATE BOOKING FORM
// =========================

function validateBookingForm() {
  const pickupLocation = document.getElementById("pickupLocation");

  const pickupDate = document.getElementById("pickupDate");

  const returnDate = document.getElementById("returnDate");

  const pickupTime = document.getElementById("pickupTime");

  const customerName = document.getElementById("customerName");

  const customerEmail = document.getElementById("customerEmail");

  const customerPhone = document.getElementById("customerPhone");

  // Pickup location
  if (!pickupLocation || pickupLocation.value.trim() === "") {
    alert("Please enter the pickup location.");

    if (pickupLocation) {
      pickupLocation.focus();
    }

    return false;
  }

  // Pickup date
  if (!pickupDate || pickupDate.value === "") {
    alert("Please select the pickup date.");

    if (pickupDate) {
      pickupDate.focus();
    }

    return false;
  }

  // Return date
  if (!returnDate || returnDate.value === "") {
    alert("Please select the return date.");

    if (returnDate) {
      returnDate.focus();
    }

    return false;
  }

  // Date validation
  const pickup = new Date(pickupDate.value + "T00:00:00");

  const returnDay = new Date(returnDate.value + "T00:00:00");

  if (returnDay < pickup) {
    alert("Return date cannot be earlier than pickup date.");

    returnDate.focus();

    return false;
  }

  // Pickup time
  if (!pickupTime || pickupTime.value === "") {
    alert("Please select a pickup time.");

    if (pickupTime) {
      pickupTime.focus();
    }

    return false;
  }

  // Customer name
  if (!customerName || customerName.value.trim() === "") {
    alert("Please enter your full name.");

    if (customerName) {
      customerName.focus();
    }

    return false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!customerEmail || !emailPattern.test(customerEmail.value.trim())) {
    alert("Please enter a valid email address.");

    if (customerEmail) {
      customerEmail.focus();
    }

    return false;
  }

  // Phone validation
  const phonePattern = /^[0-9]{10}$/;

  if (!customerPhone || !phonePattern.test(customerPhone.value.trim())) {
    alert("Please enter a valid 10-digit phone number.");

    if (customerPhone) {
      customerPhone.focus();
    }

    return false;
  }

  return true;
}

// =========================
// PROCEED TO PAYMENT
// =========================

function setupProceedButton() {
  const proceedButton = document.getElementById("proceedBtn");

  if (!proceedButton) {
    return;
  }

  proceedButton.addEventListener("click", function () {
    // Validate form
    if (!validateBookingForm()) {
      return;
    }

    // Calculate booking
    const booking = calculateBooking();

    // Get customer details
    const customerName = document.getElementById("customerName").value.trim();

    const customerEmail = document.getElementById("customerEmail").value.trim();

    const customerPhone = document.getElementById("customerPhone").value.trim();

    const pickupLocation = document
      .getElementById("pickupLocation")
      .value.trim();

    const pickupTime = document.getElementById("pickupTime").value;

    // Create booking object
    const bookingData = {
      bookingId: "BK" + Date.now().toString().slice(-6),

      userId: document.getElementById("customerId").value,

      customerName: customerName,

      customerEmail: customerEmail,

      customerPhone: customerPhone,

      bikeId: booking.bike.bikeId,

      bikeName: booking.bike.name,

      bikeBrand: booking.bike.brand,

      bikeType: booking.bike.type,

      vendor: getVendorName(booking.bike.bikeId),

      pickupLocation: pickupLocation,

      pickupDate: booking.pickupDate,

      returnDate: booking.returnDate,

      pickupTime: pickupTime,

      rentalDays: booking.rentalDays,

      pricePerDay: booking.bike.price,

      rentalAmount: booking.rentalAmount,

      securityDeposit: booking.securityDeposit,

      payableAmount: booking.payableAmount,

      bookingStatus: "Pending Payment",

      createdAt: new Date().toISOString(),
    };

    // Save current booking
    sessionStorage.setItem("currentBooking", JSON.stringify(bookingData));

    // Also save as latest booking
    localStorage.setItem("currentBooking", JSON.stringify(bookingData));

    // Go to payment page
    window.location.href = "payment.html";
  });
}

// =========================
// GET VENDOR NAME
// =========================

function getVendorName(bikeId) {
  const vendorMap = {
    B001: "Rahul Motors",
    B002: "Rahul Motors",
    B003: "Rahul Motors",

    B004: "Amit Bike Rentals",

    B005: "Sneha Rentals",
    B006: "Sneha Rentals",
  };

  return vendorMap[bikeId] || "RideRent Vendor";
}

// =========================
// MOBILE SIDEBAR
// =========================

function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");

  const sidebar = document.getElementById("sidebar");

  if (!menuToggle || !sidebar) {
    return;
  }

  menuToggle.addEventListener("click", function (event) {
    event.stopPropagation();

    sidebar.classList.toggle("active");
  });

  document.addEventListener("click", function (event) {
    if (
      window.innerWidth <= 1000 &&
      sidebar.classList.contains("active") &&
      !sidebar.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      sidebar.classList.remove("active");
    }
  });

  const sidebarLinks = sidebar.querySelectorAll("a");

  sidebarLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 1000) {
        sidebar.classList.remove("active");
      }
    });
  });
}

// =========================
// NOTIFICATION
// =========================

function setupNotification() {
  const notificationButton = document.getElementById("notificationBtn");

  if (!notificationButton) {
    return;
  }

  notificationButton.addEventListener("click", function () {
    alert("You have no new notifications.");
  });
}

// =========================
// PROFILE MENU
// =========================

function setupProfileMenu() {
  const profileMenu = document.getElementById("profileMenu");

  if (!profileMenu) {
    return;
  }

  profileMenu.addEventListener("click", function () {
    window.location.href = "../Profile/profile.html";
  });
}

// =========================
// LOGOUT
// =========================

function setupLogout() {
  const logoutLink = document.querySelector('a[href="../Logout.html"]');

  if (!logoutLink) {
    return;
  }

  logoutLink.addEventListener("click", function (event) {
    event.preventDefault();

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      sessionStorage.removeItem("userSession");

      localStorage.removeItem("userSession");

      sessionStorage.removeItem("currentBooking");

      window.location.href = "../Logout.html";
    }
  });
}

// =========================
// PHONE NUMBER INPUT
// =========================

function setupPhoneInput() {
  const phoneInput = document.getElementById("customerPhone");

  if (!phoneInput) {
    return;
  }

  phoneInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
  });
}

// =========================
// NAME INPUT
// =========================

function setupNameInput() {
  const nameInput = document.getElementById("customerName");

  if (!nameInput) {
    return;
  }

  nameInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
  });
}

// =========================
// WINDOW RESIZE
// =========================

function setupResize() {
  window.addEventListener("resize", function () {
    const sidebar = document.getElementById("sidebar");

    if (sidebar && window.innerWidth > 1000) {
      sidebar.classList.remove("active");
    }
  });
}

// =========================
// INITIALIZE PAGE
// =========================

document.addEventListener("DOMContentLoaded", function () {
  loadUser();

  loadCurrentDate();

  loadBike();

  loadRentalDetails();

  setupDateInputs();

  calculateBooking();

  setupProceedButton();

  setupMobileMenu();

  setupNotification();

  setupProfileMenu();

  setupLogout();

  setupPhoneInput();

  setupNameInput();

  setupResize();
});
