
"use strict";

/* =========================================
   SIDDHI TUTORIAL
   Main JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* MOBILE NAVIGATION */

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {

    function closeMenu() {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }

    menuToggle.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    // Close menu after selecting a link

    mainNav.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", closeMenu);

    });

    // Close menu when clicking outside navigation

    document.addEventListener("click", (event) => {

      const clickedInside =
        mainNav.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInside) {
        closeMenu();
      }

    });

    // Close menu using Escape key

    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
      }

    });

    // Close menu when screen becomes desktop-sized

    window.addEventListener("resize", () => {

      if (window.innerWidth > 760) {
        closeMenu();
      }

    });

  }


  /* AUTOMATIC COPYRIGHT YEAR */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* FAQ ACCESSIBILITY */

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {

    const summary = item.querySelector("summary");

    if (!summary) return;

    summary.addEventListener("keydown", (event) => {

      if (event.key === "Escape" && item.open) {
        item.open = false;
        summary.focus();
      }

    });

  });


  /* EXTERNAL IMAGE ERROR HANDLING */

  document.querySelectorAll("img").forEach((img) => {

    img.addEventListener("error", () => {

      img.classList.add("image-unavailable");

      // Keep a neutral fallback rather than
      // displaying a broken image indicator.

      img.style.backgroundColor = "#e9edf3";

    });

  });
});
// ==================================
// SIDDHI TUTORIAL - SUPABASE CONNECTION
// ==================================

const SUPABASE_URL = "https://tqjnfctnzizyfmwudolo.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_y7NlWO-pfXU4zyxEhoo0SQ_F84J8Bq9";

const { createClient } = supabase;

const db = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("SIDDHI TUTORIAL: Supabase connected!");
db.from("courses")
  .select("id")
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error("Supabase test:", error.message);
    } else {
      console.log("Supabase database connection successful!", data);
    }
  });
