# Task 3 — CSS Challenge: line-by-line guide + presentation lines

Syed Muhammad — WeIntern, Week 1. Read this once, then explain it in your own words. Do not memorise it like a poem.

## The whole task in 30 seconds

"Task 3 is not a website. It is proof I understand CSS. Three exercises: Flexbox for one direction, Grid for two directions, and one animation used with restraint."

## Exercise 3a — Flexbox (testimonial row)

**Files:** `index.html` — the `<div class="flex-row">` with 3 `<article class="card flex-card">` inside; `css/style.css` — the `.flex-row` block.

**Line by line:**
- `display: flex;` — turns the row into a flex container. Its children (the 3 cards) become flex items in one row.
- `justify-content: space-between;` — spreads the cards across the full width, with the leftover space between them.
- `align-items: stretch;` — makes all 3 cards the same height, even though the quotes are different lengths. Without this, a short quote would leave a short card.
- `gap: 1.5rem;` — the space between cards. One property, no margins on the cards fighting each other.
- `.flex-card { flex: 1 1 280px; }` — three numbers: grow (1 = take leftover space), shrink (1 = allowed to get smaller), basis (280px = never start narrower than this). That is why the cards are equal width.
- `@media (max-width: 768px) { .flex-row { flex-direction: column; } }` — the handbook rule. Below 768px the same row becomes a column, so the cards stack. Nothing else changes.

**Say this:** "Flexbox is 1-dimensional. It controls one row OR one column at a time. Perfect for navbars and card rows."

## Exercise 3b — Grid (gallery of 6)

**Files:** `index.html` — `<div class="grid-gallery">` with 6 `<article class="card grid-card">`; `css/style.css` — the `.grid-gallery` block.

**Line by line:**
- `display: grid;` — turns the gallery into a grid container.
- `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));` — the whole exercise in one line. Read it right to left: `minmax(250px, 1fr)` = each column is at least 250px wide, otherwise it shares the space equally (`1fr` = one fraction). `auto-fit` = fit as many of those columns as the screen allows. `repeat()` = do it as many times as fits.
- `gap: 1.5rem;` — equal spacing in both directions, rows and columns.
- There is **no media query for this section**. Resize the window: 3 columns → 2 → 1, automatically. That is the point — Grid rearranges itself.
- The 6 items are real TapQR features (Dynamic QR, Digital Profile, WhatsApp Ordering, Review Funnel, Loyalty, Analytics), so the gallery is content, not filler.

**Say this:** "Grid is 2-dimensional. It controls rows AND columns together. That is why the gallery is Grid and the navbar is Flexbox."

## Exercise 3c — Animation (ONE effect: fade-in and lift)

**Files:** `index.html` — the `#animation` section and the Replay button; `css/style.css` — `.card` transition, `.reveal`, `@keyframes fade-up`; `js/script.js` — the IntersectionObserver and the replay handler.

**Line by line:**
- `.card { transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.4s ease; }` — "when these properties change, take 0.2s (or 0.4s for opacity) and ease into it." Without `transition`, the change would be instant and jarring.
- `.card:hover { transform: translateY(-4px); }` — on hover, move the card 4px up. Subtle on purpose: 4px, 0.2 seconds. A reviewer notices it; nobody is distracted by it.
- `.reveal { opacity: 0; transform: translateY(14px); }` — cards start invisible and 14px low.
- `.reveal.is-visible { opacity: 1; transform: translateY(0); }` — when JavaScript adds `.is-visible`, the transition animates the card into place.
- `new IntersectionObserver(...)` in `script.js` — watches each `.reveal` card; when one enters the screen (`threshold: 0.15` = 15% visible), it adds `.is-visible` and then `observer.unobserve(...)` — stops watching, so the card never fades out again.
- `@keyframes fade-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }` — the only keyframes in the file, used once for the hero on page load.
- Replay button: removes `.is-visible`, waits one frame (`requestAnimationFrame` twice — the double call is what makes the browser actually register the removal), then adds it back. Same animation, run again.
- `@media (prefers-reduced-motion: reduce)` — if the visitor's system asks for less motion, every animation and transition turns off and `.reveal` cards are simply visible. That is accessibility, and reviewers notice it.

**Say this:** "I picked ONE animation — fade-in and lift — and used it everywhere. The animation supports the content, it never distracts from it."

## JavaScript — 4 small jobs (same pattern as the portfolio)

1. Footer year from `new Date().getFullYear()`.
2. Mobile menu: toggles `.is-open`, updates `aria-expanded`.
3. Scroll reveal: IntersectionObserver, described above.
4. Replay button: removes and re-adds `.is-visible`.

## If they ask…

- **"Why no framework?"** — "Week 1 is about proving I understand the fundamentals. Flexbox and Grid in plain CSS show that better than a framework hiding them."
- **"Why is the Grid section breakpoint-free?"** — "Because `auto-fit` + `minmax()` is the breakpoint. The browser does the work a media query would have done."
- **"Why only one animation?"** — "The PDF says pick one and keep it subtle. Five animations would prove I can copy effects; one, used consistently, proves I can choose."
- **"What would you improve next?"** — "A dark mode toggle like the portfolio has, and real photos in the gallery instead of letter tiles."

## What is left for Week 1 now

- [x] Task 1 — portfolio, 8 pages
- [x] Task 2 — TapQR landing page
- [x] Task 3 — CSS Challenge (this folder)
- [ ] Screenshots for all 3 tasks (names are in `WEEK1_GUIDE.md`)
- [ ] One GitHub repo, 3 folders + README, meaningful commits
- [ ] Live deploy (GitHub Pages / Netlify / Vercel) + check every link
- [ ] Presentation — Task 3 adds ~1 minute to the Task 1 script: Flexbox vs Grid, one animation
