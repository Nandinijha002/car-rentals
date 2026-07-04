// main.js — shared behavior across every page: mobile nav, dark mode, scroll reveals, auth pill

(function () {
  /* ---------- Dark mode ---------- */
  const THEME_KEY = "chalo_theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggles = document.querySelectorAll(".theme-toggle");
    toggles.forEach((btn) => {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    });
  }

  /* ---------- Mobile nav ---------- */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      links.classList.toggle("mobile-open");
      const expanded = links.classList.contains("mobile-open");
      toggle.setAttribute("aria-expanded", expanded);
    });
  }

  /* ---------- Active nav link ---------- */
  function markActiveLink() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === path) a.classList.add("active");
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initScrollReveal() {
    const items = document.querySelectorAll("[data-animate]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Auth pill in navbar ---------- */
  function initAuthPill() {
    const pill = document.querySelector("[data-auth-pill]");
    if (!pill) return;
    const user = JSON.parse(localStorage.getItem("chalo_user") || "null");
    if (user && user.name) {
      pill.innerHTML = `
        <a href="booking-history.html" class="btn btn-ghost btn-sm">👋 ${escapeHtml(user.name.split(" ")[0])}</a>
        <button type="button" class="btn btn-ghost btn-sm" id="logoutBtn">Log out</button>
      `;
      const logoutBtn = document.getElementById("logoutBtn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
          localStorage.removeItem("chalo_user");
          window.location.href = "index.html";
        });
      }
    } else {
      pill.innerHTML = `<a href="login.html" class="btn btn-outline btn-sm">Log in</a>`;
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ---------- Helpers reused by other scripts ---------- */
  window.ChaloUtils = {
    formatINR(amount) {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(amount);
    },
    escapeHtml,
  };

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    markActiveLink();
    initScrollReveal();
    initAuthPill();
  });
})();