const pickup = document.getElementById("pickup");
const returnDate = document.getElementById("return");

pickup.min = new Date().toISOString().split("T")[0];

pickup.addEventListener("change", function () {
  returnDate.min = pickup.value;
});

document.getElementById("searchForm").addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Please login first to search and book your bike.");

  window.location.href = "User/Register.html";
});


