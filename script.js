// Add verified project URLs here when they are available. Empty strings keep
// the visible links as editable placeholders without inventing destinations.
const dataProjects = [
  { live: "", repository: "" }, // Thread-Co
  { live: "", repository: "" }, // Student Result Management System
  { live: "", repository: "" }, // To-Do App
  { live: "", repository: "" }  // shivdutt.dev
];

document.querySelectorAll(".project-card").forEach((card, index) => {
  const project = dataProjects[index];
  if (!project) return;
  const urls = [project.live, project.repository];
  card.querySelectorAll("[data-editable-link]").forEach((link, linkIndex) => {
    const url = urls[linkIndex];
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
      link.title = "Opens project link in a new tab";
    } else {
      link.setAttribute("aria-disabled", "true");
      link.title = "Add this project's URL in script.js";
    }
  });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  nav.classList.toggle("open", !expanded);
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("open");
  }
});

document.querySelectorAll(".placeholder-link[aria-disabled=true]").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section-kicker, .skill-card, .service-item, .project-card").forEach((item) => {
  item.classList.add("reveal");
  revealObserver.observe(item);
});

