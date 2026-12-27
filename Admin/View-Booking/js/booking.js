// ======================================
// View Booking JavaScript
// ======================================

// Search Booking

const searchInput = document.getElementById("searchBooking");
const bookingTable = document.getElementById("bookingTable");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toUpperCase();

  const rows = bookingTable.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    const bookingID = rows[i].cells[0].textContent.toUpperCase();
    const customerName = rows[i].cells[1].textContent.toUpperCase();
    const bikeName = rows[i].cells[2].textContent.toUpperCase();

    if (
      bookingID.indexOf(filter) > -1 ||
      customerName.indexOf(filter) > -1 ||
      bikeName.indexOf(filter) > -1
    ) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
});

// ======================================
// Search Button
// ======================================

document.getElementById("searchBtn").addEventListener("click", function () {
  searchInput.focus();
});


// ======================================
// Back Dashboard
// ======================================

document.querySelector(".back-btn").addEventListener("click", function () {
  window.location.href = "../dashboard.html";
});
