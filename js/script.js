// Developer: Hunter Byerley
// Implementing Interactive Behaviors within the project code to make it functional and actionable.

function toggleMenu() {
  const menu = document.getElementById("navMenu");
  const toggle = document.querySelector(".menu-toggle");
  menu.classList.toggle("active");
  if (menu.classList.contains("active")) {
    toggle.textContent = "✕";
  } else {
    toggle.textContent = "☰";
  }
}

// Load hero Section 1st
fetch(".sections/hero.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("hero-section").innerHTML = data;
  });
// Load CTA section
fetch(".sections/cta.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("cta-section").innerHTML = data;
  });
// Content Load Error Handling (2nd)
function loadSection(elementID, filePath) {
  fetch(filePath)
    .then(function (response) {
      return response.text();
    })
    .then(function (data) {
      document.getElementById(elementID).innerHTML = data;
    })
    .catch(function (error) {
      console.log("Error Loading Section:", error);
    });
}
loadSection("hero-section", "section/hero.html");
loadSection("cta-section", "section/cta.html");
// Sticky NavBar Scroll Effect (We want the navbar to stay put but allow scrolling to happen)
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-floating");
  } else {
    navbar.classList.remove("navbar-floating");
  }
});
