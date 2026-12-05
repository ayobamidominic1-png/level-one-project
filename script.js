const menuToggle = document.getElementById("menuToggle");
const navContent = document.getElementById("navContent");

menuToggle.addEventListener("click", function () {
  navContent.classList.toggle("open");

  const icon = menuToggle.querySelector("i");

  if (navContent.classList.contains("open")) {
    icon.classList.replace("bi-list", "bi-x-lg");
  } else {
    icon.classList.replace("bi-x-lg", "bi-list");
  }
});

// Close the mobile menu after selecting a link
document.querySelectorAll(".nav-content a").forEach(function (link) {
  link.addEventListener("click", function () {
    navContent.classList.remove("open");

    const icon = menuToggle.querySelector("i");
    icon.classList.remove("bi-x-lg");
    icon.classList.add("bi-list");
  });
});

// Close the menu when clicking outside
document.addEventListener("click", function (event) {
  if (
    !navContent.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    navContent.classList.remove("open");

    const icon = menuToggle.querySelector("i");
    icon.classList.remove("bi-x-lg");
    icon.classList.add("bi-list");
  }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
