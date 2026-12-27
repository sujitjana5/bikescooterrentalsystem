// =====================================
// View Users JavaScript
// =====================================

// Search User

const searchInput = document.getElementById("searchUser");
const userTable = document.getElementById("userTable");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toUpperCase();

  const rows = userTable.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    const userID = rows[i].cells[1].textContent.toUpperCase();
    const userName = rows[i].cells[2].textContent.toUpperCase();
    const email = rows[i].cells[3].textContent.toUpperCase();

    if (
      userID.indexOf(filter) > -1 ||
      userName.indexOf(filter) > -1 ||
      email.indexOf(filter) > -1
    ) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
});

// Search Button

document.getElementById("searchBtn").addEventListener("click", function () {
  searchInput.focus();
});

// Back Dashboard Button

document.querySelector(".back-btn").addEventListener("click", function () {
  window.location.href = "../dashboard.html";
});
