// Syed Muhammad — CSS Challenge, Task 3, Week 1 — WeIntern
// Three small jobs, same as the portfolio: year, mobile menu, scroll reveal.
// The animation in 3c lives in CSS; this file only decides WHEN it runs.

// 1. Footer year — fills itself, so it never goes out of date.
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Mobile menu — same pattern as the portfolio. Toggle the class,
//    and keep aria-expanded honest so screen readers know the state.
var navToggle = document.getElementById("navToggle");
var primaryNav = document.getElementById("primaryNav");
navToggle.addEventListener("click", function () {
  var isOpen = primaryNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// 3. Scroll reveal — watch every .reveal element. When one enters the
//    screen, add .is-visible (CSS animates the fade-in and lift), then
//    stop watching it so it never fades out again.
var revealItems = document.querySelectorAll(".reveal");
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(function (item) { observer.observe(item); });

// 4. Replay button (Exercise 3c demo) — remove .is-visible from the demo
//    cards, wait one frame so the browser registers the change, then add
//    it back. That re-runs the same fade-in, nothing new is invented.
var replayBtn = document.getElementById("replayBtn");
if (replayBtn) {
  replayBtn.addEventListener("click", function () {
    var demoCards = document.querySelectorAll(".demo-row .reveal, .demo-row .card");
    demoCards.forEach(function (card) { card.classList.remove("is-visible"); });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        demoCards.forEach(function (card) { card.classList.add("is-visible"); });
      });
    });
  });
}

// 5. Bonus: dark / light mode — one class on <html>, variables do the rest.
var themeBtn = document.getElementById("themeToggle");
var savedTheme = null;
try { savedTheme = localStorage.getItem("css-challenge-theme"); } catch (e) { /* private mode */ }
if (savedTheme === "dark") document.documentElement.classList.add("dark");
var syncThemeBtn = function () {
  if (themeBtn) themeBtn.textContent = document.documentElement.classList.contains("dark") ? "☀ Light" : "☾ Dark";
};
syncThemeBtn();
if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    var dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("css-challenge-theme", dark ? "dark" : "light"); } catch (e) { /* ignore */ }
    syncThemeBtn();
  });
}

// 6. Bonus: back-to-top — appears after scrolling, smooth return.
var backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", function () {
    backToTop.hidden = window.scrollY < 600;
  }, { passive: true });
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
