# Syed Muhammad — Professional Portfolio Website

**Week 1, Task 1 — WeIntern Web Development Internship**

A professional, responsive portfolio for Syed Muhammad, web developer and engineering student — founder of TapQR and iclaude.in, and builder of Freshlaa.

## Objective

Present Syed as a capable frontend developer with real products, clear structure, and professional presentation — using semantic HTML, modern CSS and light JavaScript only.

## Pages

- `index.html` — Home: hero, skills preview, featured projects, testimonials
- `about.html` — About: profile summary, career interests, journey timeline, skill bars, resume download
- `projects.html` — Projects: TapQR, iclaude.in and Freshlaa, with a working category filter
- `contact.html` — Contact: email / social links and a validated contact form

### Additional pages (optional in the PDF, now built)
- `skills.html` — Skills: Frontend, Frameworks & Backend, Tools & Workflow, with levels
- `resume.html` — Resume: full resume on a page + Download PDF + Print
- `blog.html` — Blog Preview: 6 preview cards with title, category, read time and excerpt
- `testimonials.html` — Testimonials: 6 quotes with stars, name and role

## Projects featured

1. **TapQR** — Smart QR platform. One dynamic QR for profile, menu, WhatsApp ordering, review funnel, loyalty, appointments and UPI payments. Live: https://tapqr.shop
2. **iclaude.in** — Free file tools. Image, PDF and video tools including an exact-KB compressor for exam/job forms. Live: https://iclaude.in
3. **Freshlaa** — Fresh grocery delivery. Catalogue, search, cart and same-day delivery slots. In progress.

## Tech stack

- HTML5 (semantic: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (variables, Flexbox, CSS Grid, media queries, transitions)
- JavaScript (dark/light mode, mobile menu, scroll reveal, project filter, form validation)
- Font: Inter via Google Fonts, system-font fallback

## Bonus features (from the handbook)

- Dark / light mode toggle, saved in `localStorage`
- Smooth scrolling navigation
- Animated section reveals on scroll (IntersectionObserver)
- Project filtering by category (All / SaaS / Web Tools / E-commerce)
- Resume download button (`assets/Syed-Muhammad-Resume.pdf`)
- Accessibility: visible focus states, `alt` / `aria` labels, `prefers-reduced-motion` support

## Folder structure

```
portfolio-website/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── skills.html
├── resume.html
├── blog.html
├── testimonials.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── Syed-Muhammad-Resume.pdf
│   └── images/
├── screenshots/
└── README.md
```

## How to run

No build step, no server needed. Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Responsive behaviour

- Desktop (>900px): 3-column grids, side-by-side hero
- Tablet (768–900px): 2-column grids, stacked hero
- Mobile (≤768px): single column, hamburger menu, touch-friendly buttons and fields, no horizontal scrolling

## Screenshots

Saved in `screenshots/`:

- `portfolio-home-desktop.png` — home, desktop
- `portfolio-home-mobile.png` — home, mobile
- `portfolio-projects.png` — projects section
- `portfolio-contact.png` — contact page

## Author

Syed Muhammad — Web Developer Intern, WeIntern Pvt Ltd
Email: mustakheem63@gmail.com — GitHub: https://github.com/syedmustakhem
