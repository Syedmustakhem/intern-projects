

(function () {
  "use strict";


  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

 
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Dark / light mode — one class on <html>, CSS variables do the rest.
  //    Saved in localStorage, so the choice survives a reload.
  var themeBtn = document.getElementById("themeToggle");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (e) { /* private mode */ }
  if (savedTheme === "dark") document.documentElement.classList.add("dark");
  var syncThemeBtn = function () {
    if (themeBtn) themeBtn.textContent = document.documentElement.classList.contains("dark") ? "☀ Light" : "☾ Dark";
  };
  syncThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.classList.toggle("dark");
      try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch (e) { /* ignore */ }
      syncThemeBtn();
    });
  }

  // 4. Reveal on scroll — IntersectionObserver adds .is-visible
  //    when a section enters the viewport. No library needed.
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // 5. Project filtering — only on projects.html.
  //    Each card has data-category; a button shows one category at a time.
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".project-card");
  if (filterBtns.length && cards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var wanted = btn.dataset.filter;
        cards.forEach(function (card) {
          var show = wanted === "all" || card.dataset.category === wanted;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // 6. Contact form — HTML does the first check (required, type=email).
  //    This adds a clear message and a success state. No backend in
  //    Week 1, so we confirm on the page instead of sending anything.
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
        invalid.forEach(function (f) { f.classList.add("is-invalid"); });
        if (errorEl) {
          errorEl.textContent = "Please check the highlighted fields — a valid email and a message of at least 10 characters are needed.";
          errorEl.hidden = false;
        }
        invalid[0].focus();
        return;
      }
      form.querySelectorAll(".is-invalid").forEach(function (f) { f.classList.remove("is-invalid"); });
      if (successEl) successEl.hidden = false;
      form.reset();
    });
    form.querySelectorAll("input, textarea").forEach(function (field) {
      field.addEventListener("input", function () { field.classList.remove("is-invalid"); });
    });
  }
})();
