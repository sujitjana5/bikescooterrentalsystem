// ======================================
// Search Feedback
// ======================================

const searchInput = document.getElementById("searchFeedback");
const feedbackTable = document.getElementById("feedbackTable");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toUpperCase();

  const rows = feedbackTable.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    const feedbackID = rows[i].cells[0].textContent.toUpperCase();
    const customerName = rows[i].cells[1].textContent.toUpperCase();

    if (feedbackID.indexOf(filter) > -1 || customerName.indexOf(filter) > -1) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
});

// ======================================
// Search Button
// ======================================

document
  .querySelector(".search-box button")
  .addEventListener("click", function () {
    searchInput.focus();
  });

// ======================================
// Back Button
// ======================================

document.querySelector(".back-btn").addEventListener("click", function () {
  window.location.href = "../dashboard.html";
});
