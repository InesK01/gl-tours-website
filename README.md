# GL Tours — Website Starter

A responsive React + Vite starter website for a Brazil tours business, with Rio de Janeiro as the primary destination.

## What's included

- Responsive landing page and navigation
- Tour cards with example descriptions, categories, durations, locations and starting prices
- Search and category filters
- Save/favourite tour interaction
- Tour detail and booking-request modal
- Date, guest count and contact fields
- About, how-it-works, FAQ and contact sections
- Responsive mobile layout

## Important before launch

This is a **front-end prototype**, not a production booking system. Prices and tour details are examples and must be verified. The demo booking form does not send, save or process personal data. It does not take payments or confirm availability.

Before accepting real bookings:
1. Replace all sample prices, inclusions, locations, photos and policies with verified business information.
2. Replace `https://wa.me/` in `src/main.jsx` with the official WhatsApp link, including the full international number.
3. Connect the booking form to a backend/API and email notifications.
4. Add a secure payment provider (for example, Stripe or Mercado Pago) through a server-side integration. Never put secret API keys in frontend code.
5. Add privacy policy, terms, cancellation policy, cookie disclosures as applicable, and consent/data retention handling.
6. Use genuine reviews only, and verify image licenses/usage rights before publishing.
7. Add a booking calendar or availability management process and test it end to end.

## Requirements

- Node.js (LTS recommended)
- npm (included with Node.js)
- Git (optional, for version control)

## Run locally

Open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`. Open it in your browser.

To make a production build:

```bash
npm run build
npm run preview
```

## Deploy

After `npm run build`, the static output is in `dist/`. You can deploy the front end to Vercel, Netlify or another static host. A real booking/payment workflow still needs a backend or trusted booking platform.

## Main files

- `src/main.jsx` — content, tour data, filters and modal interactions
- `src/styles.css` — visual design and responsive layout
- `index.html` — page title and metadata
