(function () {
  "use strict";

  /* Footer year */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Mobile nav */
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const mediaQuery = window.matchMedia("(max-width: 720px)");

  function closeNav() {
    if (!nav || !toggleBtn) return;
    nav.classList.remove("open");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  function openNav() {
    if (!nav || !toggleBtn) return;
    nav.classList.add("open");
    toggleBtn.setAttribute("aria-expanded", "true");

    const firstLink = nav.querySelector("a");
    if (firstLink) firstLink.focus({ preventScroll: true });
  }

  function toggleNav() {
    if (!nav || !toggleBtn) return;
    nav.classList.contains("open") ? closeNav() : openNav();
  }

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", toggleNav);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });

    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("open")) return;
      if (!nav.contains(e.target) && !toggleBtn.contains(e.target)) {
        closeNav();
      }
    });

    /* Compatibility-safe resize listener */
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", () => {
        if (!mediaQuery.matches) closeNav();
      });
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(() => {
        if (!mediaQuery.matches) closeNav();
      });
    }
  }
})();