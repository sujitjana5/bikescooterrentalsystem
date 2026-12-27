// Delete Bike

document.getElementById("delete-Btn").addEventListener("click", function () {
  alert("Bike Deleted Successfully.");

  // Go back to Manage Bike page
  window.location.href = "manage-bikes.html";
});

// Cancel

document.getElementById("cancel-Btn").addEventListener("click", function () {
  window.location.href = "manage-bikes.html";
});
