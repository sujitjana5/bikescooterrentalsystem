// Active Menu

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    menuItems.forEach((i) => i.classList.remove("active"));

    item.classList.add("active");
  });
});

// Current Date

const date = new Date();

document.getElementById("currentDate").innerHTML = date.toDateString();

// Sidebar Toggle

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");

menuBtn.onclick = function () {
  sidebar.classList.toggle("active");
};

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0px)";
  });
});

// View Button

document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.onclick = function () {
    alert("View Booking Details");
  };
});

// Edit Button

document.querySelectorAll(".edit-btn").forEach((btn) => {
  btn.onclick = function () {
    alert("Edit Booking");
  };
});

// Delete Button

document.querySelectorAll(".delete-btn").forEach((btn) => {
  btn.onclick = function () {
    if (confirm("Are you sure you want to delete this booking?")) {
      this.closest("tr").remove();
    }
  };
});

// Revenue Chart
const revenueChart = document.getElementById("revenueChart");

if (revenueChart) {
  new Chart(revenueChart, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "Revenue",
          data: [12000, 18000, 15000, 22000, 26000, 30000],
          borderColor: "#ff9800",
          backgroundColor: "rgba(255,152,0,0.2)",
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });
}

// Booking Chart
const bookingChart = document.getElementById("bookingChart");

if (bookingChart) {
  new Chart(bookingChart, {
    type: "bar",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "Bookings",
          data: [20, 35, 28, 45, 50, 60],
          backgroundColor: [
            "#ff9800",
            "#3b82f6",
            "#10b981",
            "#ef4444",
            "#8b5cf6",
            "#f59e0b",
          ],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });
}

// Revenue Statistics
const bikeChart = document.getElementById("bikePieChart");

new Chart(bikeChart, {
  type: "pie",
  data: {
    labels: ["Sports Bike", "Scooter", "Cruiser", "Electric"],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: ["#ff9800", "#3b82f6", "#10b981", "#ef4444"],
        borderWidth: 2,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",
      },
    },
  },
});
