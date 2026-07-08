// ===========================================================
//  Boukeha Hani Abderraouf — Portfolio
//  Vanilla JS: mobile menu, navbar state, scroll reveal
// ===========================================================

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// ----- Mobile menu -----
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navMobile = document.getElementById("navMobile");

function closeMenu() {
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Close the menu after clicking a link
navMobile.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", closeMenu)
);

// ----- Navbar background on scroll -----
const onScroll = () => {
  if (window.scrollY > 24) {
    nav.classList.add("is-scrolled");
  } else {
    nav.classList.remove("is-scrolled");
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ----- Reveal elements on scroll -----
const revealEls = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -80px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: show everything
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
