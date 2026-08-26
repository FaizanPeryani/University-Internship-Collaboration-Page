# SafeX Campus Internship Program — Landing Page

A single-file, dependency-free landing page SafeX can use to pitch university internship partnerships to career centers and department heads.

**Live file:** `index.html` — open it directly in a browser, or deploy it (see below).

---

## What's inside

One self-contained HTML file (~38 KB) with all CSS and JS inline. No build step, no npm install, no framework. Only external requests are two Google Fonts preconnects, so it loads in well under a second on a normal connection.

### Sections (in order)

| Section | Purpose |
|---|---|
| **Header / nav** | Sticky nav, logo, dark/light toggle, primary "Start a Partnership" CTA |
| **Hero** | Headline + subhead, two CTAs, a live "stat strip" (partners, interns placed, return-offer rate, rating), and a "cohort snapshot" panel showing current pod capacity |
| **Program overview** (`#program`) | Six cards covering duration, structure, mentorship, pay, capstone, and eligibility |
| **Benefits** (`#benefits`) | Two-column comparison: benefits for students vs. benefits for the university |
| **How it works** (`#how-it-works`) | The real six-step partnership timeline, from kickoff call to showcase |
| **Testimonials** | Three placeholder quote cards, clearly flagged as placeholders — swap in real quotes once a cohort completes |
| **FAQ** (`#faq`) | Accordion covering eligibility, pay, remote/onsite, seat counts, timeline, and academic credit |
| **Apply / contact form** (`#apply`) | Validated form (university, contact name, title, email, phone, interest range, message) |
| **Footer** | Nav links + a reminder that placeholder data needs to be replaced before publishing |

---

## The contact form

The form does full client-side validation (required fields, email format) before submitting, and is wired to submit to **Formspree**.

To go live:

1. Create a form at [formspree.io](https://formspree.io) and copy your endpoint (`https://formspree.io/f/xxxxxxx`).
2. In `index.html`, find this line near the bottom of the `<script>` block:
   ```js
   const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
   ```
3. Replace `YOUR_FORM_ID` with your real endpoint.

Until you do that, the form runs in **demo mode**: it validates normally, logs the submission to the browser console, and shows a success message — so you can demo the full flow before Formspree is connected. Any other hosted form backend (Netlify Forms, Google Forms via a proxy, your own API) can be swapped in by changing the `fetch()` call in the same block.

---

## Customizing for a specific university

Everything that should change per-university is in plain text or a handful of constants near the top of the body:

- **Hero headline/subhead** — first `<section class="hero">` block.
- **Stat strip numbers** (`18`, `230+`, `94%`, `4.8/5`) — these are SafeX-wide placeholder numbers. Replace with real, current figures before sending to a partner; don't leave placeholder stats in outbound materials.
- **Cohort snapshot panel** — pod names/seat counts in the hero panel; adjust to whatever pods are actually open that term.
- **Testimonials** — replace the three placeholder cards (marked with a "Placeholder quote" tag) with real student/career-center quotes, names, majors, and class years once available. Never invent a quote or attribute one to a real person without consent.
- **FAQ answers** — timeline dates ("December... March") are examples; confirm actual dates each cycle.
- **Contact email** — `partnerships@safex.example.com` in the Apply section — replace with a real inbox.
- **University-specific copy** — if you want a version pre-filled for one school (e.g. mentioning their name in the hero or a dedicated OG image), duplicate `index.html` per partner (e.g. `index-northbridge.html`) rather than templating it dynamically, to keep this a static, zero-build file.

All colors, type, and spacing are controlled by CSS variables in `:root` and `html[data-theme="dark"]` at the top of the `<style>` block — change the hex values there to re-theme the whole page at once.

---

## Deployment

This is a static file, so any static host works:

**GitHub Pages**
```bash
git init
git add index.html README.md
git commit -m "SafeX campus partnership landing page"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
Then in the repo settings, enable **Pages** → deploy from `main` → `/ (root)`.

**Vercel**
```bash
npm i -g vercel
vercel --prod
```
No configuration needed — Vercel serves the root `index.html` automatically.

**Netlify**
Drag the folder containing `index.html` onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect the GitHub repo.

---

## Performance & accessibility notes

- Single HTML file, ~38 KB total, no image assets (all icons are inline SVG) — loads in well under 3 seconds on any normal connection.
- Fully responsive from ~360px mobile widths up through desktop; the stat strip, benefits grid, and step grid all reflow to single/double columns on small screens.
- Respects `prefers-reduced-motion` (disables scroll-reveal and pulse animations for users who've asked for reduced motion).
- Form fields have visible focus states and inline error messages tied to each field.
- Dark/light toggle is session-only (no `localStorage`), so it won't conflict with sandboxed preview environments; wire up persistence if you want it to stick across visits on the deployed site.

---

## Before you send this to a real university

This page ships with realistic-looking **placeholder statistics and placeholder testimonials** so the layout and tone can be evaluated. Do not send it to a partner with fabricated numbers or invented quotes attached to named people — replace every placeholder with verified, current data first.
