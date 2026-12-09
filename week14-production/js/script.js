
"use strict";

// Automatically identify the current page in the navigation.
const currentPage =
  window.location.pathname.split("/").pop() || "index.html";

const navigationLinks = document.querySelectorAll(".nav-list a");

navigationLinks.forEach((link) => {
  const linkPage = new URL(link.href).pathname.split("/").pop();

  if (linkPage === currentPage) {
    link.setAttribute("aria-current", "page");
  } else {
    link.removeAttribute("aria-current");
  }
});

console.log("Hill Country Coffee navigation is ready.");
