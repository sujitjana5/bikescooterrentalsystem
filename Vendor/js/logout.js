const logoutLink = document.querySelector('a[href="Logout.html"]');

if (logoutLink) {
  logoutLink.addEventListener("click", function (e) {
    e.preventDefault();

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      window.location.href = "Logout.html";
    }
  });
}
