// =========================================================
// VENDOR LOGIN JAVASCRIPT
// =========================================================

// =========================================================
// 1. GET ELEMENTS
// =========================================================

const loginForm = document.getElementById("vendorLoginForm");

const vendorId = document.getElementById("vendorId");

const vendorPassword = document.getElementById("vendorPassword");

const passwordToggle = document.getElementById("passwordToggle");

const passwordIcon = document.getElementById("passwordIcon");

const rememberMe = document.getElementById("rememberMe");

const loginMessage = document.getElementById("loginMessage");

const vendorIdError = document.getElementById("vendorIdError");

const passwordError = document.getElementById("passwordError");

const forgotPassword = document.getElementById("forgotPassword");

// =========================================================
// 2. DEMO VENDOR DATA
// =========================================================
// Frontend testing only.
// Later this will come from your database/PHP.

const vendors = [
  {
    vendorId: "V001",
    password: "rahul123",
    vendorName: "Rahul Motors",
  },

  {
    vendorId: "V002",
    password: "amit123",
    vendorName: "Amit Bike Rentals",
  },

  {
    vendorId: "V003",
    password: "sneha123",
    vendorName: "Sneha Rentals",
  },
];

// =========================================================
// 3. SHOW / HIDE PASSWORD
// =========================================================

if (passwordToggle && vendorPassword && passwordIcon) {
  passwordToggle.addEventListener("click", function () {
    if (vendorPassword.type === "password") {
      vendorPassword.type = "text";

      passwordIcon.classList.remove("fa-eye");

      passwordIcon.classList.add("fa-eye-slash");

      passwordToggle.setAttribute("aria-label", "Hide password");
    } else {
      vendorPassword.type = "password";

      passwordIcon.classList.remove("fa-eye-slash");

      passwordIcon.classList.add("fa-eye");

      passwordToggle.setAttribute("aria-label", "Show password");
    }
  });
}

// =========================================================
// 4. CLEAR ERROR
// =========================================================

function clearErrors() {
  if (vendorIdError) {
    vendorIdError.textContent = "";
  }

  if (passwordError) {
    passwordError.textContent = "";
  }

  if (loginMessage) {
    loginMessage.textContent = "";

    loginMessage.classList.remove("show");
  }
}

// =========================================================
// 5. SHOW LOGIN MESSAGE
// =========================================================

function showLoginMessage(message) {
  if (!loginMessage) {
    return;
  }

  loginMessage.textContent = message;

  loginMessage.classList.add("show");
}

// =========================================================
// 6. FORM VALIDATION
// =========================================================

function validateLogin() {
  clearErrors();

  let isValid = true;

  // Vendor ID

  const idValue = vendorId.value.trim();

  if (idValue === "") {
    vendorIdError.textContent = "Please enter your Vendor ID.";

    isValid = false;
  }

  // Password

  const passwordValue = vendorPassword.value;

  if (passwordValue.trim() === "") {
    passwordError.textContent = "Please enter your password.";

    isValid = false;
  }

  return isValid;
}

// =========================================================
// 7. LOGIN
// =========================================================

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Validate fields

    if (!validateLogin()) {
      return;
    }

    const enteredId = vendorId.value.trim();

    const enteredPassword = vendorPassword.value;

    // Find vendor

    const loggedInVendor = vendors.find(function (vendor) {
      return (
        vendor.vendorId === enteredId && vendor.password === enteredPassword
      );
    });

    // Login failed

    if (!loggedInVendor) {
      showLoginMessage("Invalid Vendor ID or password.");

      return;
    }

    // =================================================
    // LOGIN SUCCESS
    // =================================================

    const vendorSession = {
      vendorId: loggedInVendor.vendorId,

      vendorName: loggedInVendor.vendorName,
    };

    // Remember me

    if (rememberMe && rememberMe.checked) {
      localStorage.setItem("vendorSession", JSON.stringify(vendorSession));
    } else {
      sessionStorage.setItem("vendorSession", JSON.stringify(vendorSession));
    }

    // Redirect to dashboard

    window.location.href = "dash.html";
  });
}

// =========================================================
// 8. FORGOT PASSWORD
// =========================================================

if (forgotPassword) {
  forgotPassword.addEventListener("click", function (event) {
    event.preventDefault();

    alert("Please contact the administrator to reset your vendor password.");
  });
}

// =========================================================
// 9. REMOVE ERROR WHEN USER TYPES
// =========================================================

if (vendorId) {
  vendorId.addEventListener("input", function () {
    if (vendorIdError) {
      vendorIdError.textContent = "";
    }

    if (loginMessage) {
      loginMessage.classList.remove("show");
    }
  });
}

if (vendorPassword) {
  vendorPassword.addEventListener("input", function () {
    if (passwordError) {
      passwordError.textContent = "";
    }

    if (loginMessage) {
      loginMessage.classList.remove("show");
    }
  });
}

// =========================================================
// 10. DEMO LOGIN INFORMATION
// =========================================================

console.log("Vendor Login System Loaded.");

console.log("Demo Vendor IDs: V001, V002, V003");
console.log("Demo Password: password123");