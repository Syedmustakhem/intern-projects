# CSS Challenge — Week 1, Task 3 (WeIntern)

**Author:** Syed Muhammad — Web Developer Intern, WeIntern
**Goal:** prove Flexbox, Grid and animation separately, in three small exercises.

## What it is

One page, three sections:

| Exercise | What it shows | Key CSS |
|---|---|---|
| 3a · Flexbox | 3 testimonial cards in a row on desktop, stacked on mobile | `display: flex`, `justify-content`, `align-items`, `gap`, `flex: 1 1 280px` |
| 3b · Grid | Gallery of 6 real TapQR features, rearranges itself | `display: grid`, `repeat(auto-fit, minmax(250px, 1fr))` |
| 3c · Animation | One effect — fade-in and lift — on scroll and on hover | `transition`, `transform`, one `@keyframes fade-up` |

## Tech stack

HTML5 (semantic: `header`, `nav`, `main`, `section`, `article`, `footer`), CSS3, a little JavaScript. No framework, no build step.

## Folder structure

```
css-challenge/
├── index.html          # all three exercises
├── css/style.css       # one stylesheet, CSS variables
├── js/script.js        # year, mobile menu, scroll reveal, replay button
├── screenshots/        # flex-desktop, flex-mobile, grid-layout, animation-demo
└── README.md
```

## How to run

Open `index.html` in a browser, or serve the folder (`python3 -m http.server`) and visit `http://localhost:8000`. No install step.

## How to test it (for the presentation)

1. **Flexbox:** desktop → 3 cards side by side, same height. Shrink below 768px → they stack into one column.
2. **Grid:** resize the window → 3 columns become 2, then 1, with no media query in that section.
3. **Animation:** scroll — cards fade in once. Hover a card — it lifts 4px. Press "Replay the animation" — the fade-in runs again.

## The one-line difference (the examiner's favourite question)

> "Flexbox is 1-dimensional — one row OR one column. Grid is 2-dimensional — rows AND columns together. That is why the navbar and the card row are Flexbox, and the gallery is Grid."

## Bonus / additional features

- Dark / light mode toggle, saved in `localStorage` (same as Tasks 1 and 2)
- Animated underline on nav links (`transform: scaleX`, no layout shift)
- Back-to-top button after scrolling
- Replay button for the animation demo, sticky nav, mobile hamburger menu
- `prefers-reduced-motion` support — animation turns itself off

## Design

Same system as the portfolio and the TapQR landing page: vivid blue `#2447F9`, Inter font, 18px radius, light background. Testimonials reuse Priya (cafe), Rahul (salon) and Anita (boutique) from the landing page, so the three projects tell one consistent story.

## Screenshots

To be added: `flex-desktop.png`, `flex-mobile.png`, `grid-layout.png`, `animation-demo.png` in `screenshots/`.
