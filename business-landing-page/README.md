# TapQR — Responsive Business Landing Page

**Week 1, Task 2 — WeIntern Web Development Internship**

A modern, responsive landing page for TapQR, a real smart-QR platform for small businesses. One QR code becomes a full digital business: profile, menu, orders, reviews and payments.

Live site: https://tapqr.shop

## Objective

Build a landing page that communicates value clearly, guides a visitor through features to a demo request, and works cleanly on desktop, tablet and mobile — using only semantic HTML, CSS and light JavaScript.

## Tech stack

- HTML5 (semantic: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (variables, Flexbox, CSS Grid, media queries, transitions)
- JavaScript (mobile menu, scroll reveal, pricing toggle, form validation)
- Font: Inter via Google Fonts, with a system-font fallback

## Features

- Sticky navigation with a mobile hamburger menu (below 768px)
- Hero section with headline, supporting copy, two CTAs and a CSS-built phone mockup
- Services section with 6 real TapQR features in a responsive card grid
- How It Works in 3 steps
- Pricing with a Monthly / Yearly toggle (Pro: ₹199/month or ₹999/year)
- Testimonials, contact section and footer
- Contact form with HTML validation (`required`, `type="email"`, `pattern`) plus JavaScript error/success states
- Fade-in reveal on scroll, card hover lift, visible focus states, `prefers-reduced-motion` support

## Bonus / additional features

Beyond the handbook requirements (sticky nav, secondary CTA, icons and
JavaScript form validation were already included):

- Live demo in the hero — type a business name and the phone mockup updates instantly
- Dark / light mode toggle, saved in `localStorage`
- FAQ accordion (5 questions, one answer open at a time, `aria-expanded`)
- Back-to-top button after scrolling
- Pricing Monthly / Yearly toggle, testimonials, stats strip, How It Works
- Fade-in reveal on scroll, card hover lift, visible focus states, `prefers-reduced-motion`

## Folder structure

```
business-landing-page/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── screenshots/
└── README.md
```

## How to run

No build step and no server needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Responsive behaviour

- Desktop (>900px): 3-column feature grid, side-by-side hero
- Tablet (768–900px): 2-column grid, stacked hero
- Mobile (≤768px): single column, hamburger navigation, touch-friendly buttons and form fields, no horizontal scrolling

## Screenshots

Saved in `screenshots/`:

- `landing-desktop.png` — full landing page, desktop
- `landing-hero-mobile.png` — hero section, mobile
- `landing-services.png` — services section
- `landing-contact-form.png` — contact form

## Author

Syed Muhammad — Web Developer Intern, WeIntern Pvt Ltd
