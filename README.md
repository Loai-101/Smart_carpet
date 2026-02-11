# Smart Prayer Mat – Electronic Imam for Elderly

A modern, production-ready React frontend for the Smart Prayer Mat product. Bilingual (Arabic/English), RTL support, and premium Islamic-inspired UI.

## Tech Stack

- **React 18** + **Vite 5**
- **React Router 6**
- **Tailwind CSS** (RTL-aware)
- **i18next** (AR/EN)
- **react-helmet-async** (SEO)
- **Lucide React** (icons)

## Run locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # optional: preview production build
```

## Deploy on Vercel

The project is configured for [Vercel](https://vercel.com):

1. Push your code to GitHub/GitLab/Bitbucket.
2. Import the repo in [Vercel](https://vercel.com/new); Vercel will detect Vite.
3. Deploy (no env vars required).

`vercel.json` is included so client-side routes (e.g. `/product`, `/order`, `/contact`) work on refresh and direct links.

## Project structure

```
src/
  components/     # Button, Card, SectionHeading, FAQAccordion, TestimonialCard, ProductQuantitySelector
  layout/         # Navbar, Footer, MainLayout
  pages/          # Home, Product, Order, Contact, NotFound
  router/         # React Router + lazy routes
  i18n/           # i18next + locales (en.json, ar.json)
  context/        # CartContext (localStorage), ToastContext
  data/           # product.js (mock data)
  styles/         # globals.css (Tailwind + custom)
  App.jsx
  main.jsx
```

## Features

- **Languages:** Arabic (RTL) and English (LTR) with navbar switcher (AR / EN).
- **Pages:** Home, Product, Order, Contact, 404.
- **Cart:** Add to cart on Product page, count in navbar, persisted in `localStorage`.
- **Forms:** Basic validation and error states on Order and Contact.
- **SEO:** Page-specific title/description via `react-helmet-async`.
- **Accessibility:** Focus rings, labels, and contrast-friendly colors.

## Frontend only

No backend or APIs. Order submit and contact form only validate and show a success toast (and `console.log` for order payload).
