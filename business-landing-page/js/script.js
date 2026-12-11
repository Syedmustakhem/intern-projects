

(function () {
  "use strict";

  
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var billingBtns = document.querySelectorAll(".billing-btn");
  var priceValue = document.querySelector(".price-value");
  var pricePeriod = document.querySelector(".price-period");
  billingBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      billingBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      if (!priceValue || !pricePeriod) return;
      if (btn.dataset.billing === "yearly") {
        priceValue.textContent = priceValue.dataset.yearly;
        pricePeriod.textContent = "/ year";
      } else {
        priceValue.textContent = priceValue.dataset.monthly;
        pricePeriod.textContent = "/ month";
      }
    });
  });

  
  var form = document.getElementById("contactForm");
  var errorEl = document.getElementById("formError");
  var successEl = document.getElementById("formSuccess");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (errorEl) errorEl.hidden = true;
      if (successEl) successEl.hidden = true;

      var invalid = form.querySelectorAll(":invalid");
      if (invalid.length > 0) {
        invalid.forEach(function (field) { field.classList.add("is-invalid"); });
        if (errorEl) {
          errorEl.textContent = "Please check the highlighted fields — a valid email and at least 10 characters in your message are needed.";
          errorEl.hidden = false;
        }
        invalid[0].focus();
        return;
      }

      form.querySelectorAll(".is-invalid").forEach(function (field) {
        field.classList.remove("is-invalid");
      });
      if (successEl) successEl.hidden = false;
      form.reset();
    });

    // Clear the red border as soon as the user fixes a field.
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        field.classList.remove("is-invalid");
      });
    });
  }

  // Bonus 1. Dark / light mode — one class on <html>, variables do the rest.
  var themeBtn = document.getElementById("themeToggle");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("tapqr-theme"); } catch (e) { /* private mode */ }
  if (savedTheme === "dark") document.documentElement.classList.add("dark");
  var syncThemeBtn = function () {
    if (themeBtn) themeBtn.textContent = document.documentElement.classList.contains("dark") ? "☀ Light" : "☾ Dark";
  };
  syncThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.classList.toggle("dark");
      try { localStorage.setItem("tapqr-theme", dark ? "dark" : "light"); } catch (e) { /* ignore */ }
      syncThemeBtn();
    });
  }

  // Bonus 2. Live demo — typing a business name updates the phone mockup.
  var demoInput = document.getElementById("demoBusinessName");
  var demoName = document.getElementById("demoName");
  var demoAvatar = document.getElementById("demoAvatar");
  if (demoInput && demoName && demoAvatar) {
    demoInput.addEventListener("input", function () {
      var name = demoInput.value.trim();
      demoName.textContent = name || "Sharma Sweets & Snacks";
      demoAvatar.textContent = name ? name.charAt(0).toUpperCase() : "S";
    });
  }

  // Bonus 3. FAQ accordion — open one answer, close the others.
  var faqBtns = document.querySelectorAll(".faq-question");
  faqBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var answer = btn.nextElementSibling;
      var willOpen = answer.hidden;
      faqBtns.forEach(function (b) {
        b.setAttribute("aria-expanded", "false");
        b.querySelector("span").textContent = "+";
        b.nextElementSibling.hidden = true;
      });
      if (willOpen) {
        answer.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        btn.querySelector("span").textContent = "−";
      }
    });
  });

  // Bonus 4. Back-to-top — appears after scrolling, smooth return.
  var backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", function () {
      backToTop.hidden = window.scrollY < 600;
    }, { passive: true });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
