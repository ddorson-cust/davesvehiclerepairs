/* ==========================================================================
   Dave's Vehicle Repairs — Site Script
   ========================================================================== */

/* --------------------------------------------------------------------------
   CONFIGURATION — edit the values below to update site-wide links.
   -------------------------------------------------------------------------- */

// Contact email address used by the "EMAIL US" button.
// Replace YOUR_EMAIL_ADDRESS with the real business email.
const CONTACT_EMAIL = "YOUR_EMAIL_ADDRESS";

/* --------------------------------------------------------------------------
   Apply configuration
   -------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  // Wire up the email button.
  const emailBtn = document.getElementById("email-us-btn");
  const emailAddressLabel = document.getElementById("email-us-address");
  if (emailBtn) {
    emailBtn.setAttribute("href", `mailto:${CONTACT_EMAIL}`);
  }
  if (emailAddressLabel) {
    emailAddressLabel.textContent = CONTACT_EMAIL;
  }

  /* ------------------------------------------------------------------------
     Mobile navigation toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close mobile menu after a link is tapped.
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Active nav link highlighting based on scroll position
     ------------------------------------------------------------------------ */
  const sections = [
    { id: "top", nav: "home" },
    { id: "about", nav: "about" },
    { id: "contact", nav: "contact" },
  ];

  const navLinks = document.querySelectorAll("[data-nav]");

  function setActiveNav(navName) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === navName);
    });
  }

  function updateActiveNavOnScroll() {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0].nav;

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el && el.offsetTop <= scrollPos) {
        current = section.nav;
      }
    });

    setActiveNav(current);
  }

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();
});
