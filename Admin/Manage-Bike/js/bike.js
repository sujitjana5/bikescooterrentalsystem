

// Add Bike

document.querySelectorAll(".add-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    window.location.href = "add-bikes.html";
  });
});

// Update Bike

document.querySelectorAll(".edit-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    window.location.href = "update-bikes.html";
  });
});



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


