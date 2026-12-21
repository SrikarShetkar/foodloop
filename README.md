# FoodLoop

FoodLoop is a static, multi-page website that turns surplus food into value. It connects people who have excess food with people who need it, showcases upcycled products, links buyers to farmers, and maps nearby recipients.

## Features

- **Shared demo data** — one `data.js` source for products, farmers, recipients, impact figures and seeded donations, rendered into the pages by `app.js`.
- **Home** — gradient hero with `#FOODSAVE` tag, Our Mission, "What we do", a four-step How FoodLoop Works section, Explore Services, featured products, farmer preview, labelled demo impact bars, and a closing CTA.
- **Donate** — expanded demo form with contact details, category, unit, expiry date and optional expiry time, pickup date/time, instructions and consent, inline validation, seeded and browser-saved donation history with demo statuses, and a thank-you card.
- **Marketplace** — 12 non-produce upcycled products in evenly sized cards, with category filters, product detail dialog, waste-saved badges and prices. The shared basket has thumbnails, quantity steppers, tabs for demo orders, checkout and local order history.
- **Farmer's Market** — live search, category and max-price filters that work together, an empty state, farm-vs-market pricing with savings percentages, stock badges, farmer profile dialogs and demo enquiry dialogs.
- **Find Recipients** — recipient search, type filters, Leaflet map with custom coloured markers, linked side list, detail dialogs with demo contact and "View on map", plus animated activity counters.
- **Demo controls** — localStorage-backed cart, donations and orders; a shared footer reset button clears all demo data and reseeds examples.
- **Shared UI** — sticky responsive navigation with mobile menu and cart badge, single-row footer navigation, contact and credit block, skip link, focus states, demo notes and reduced-motion support.

## Tech stack

Plain HTML, CSS and vanilla JavaScript with `data.js` for static demo datasets and `app.js` for shared behaviour. No framework, build step, backend, database, auth or payment gateway. Google Fonts (Bricolage Grotesque and Figtree) and Leaflet (CDN) are the only external dependencies. Local images are committed in the repository.

## Full-stack implementation

The separate `foodloop(March)` directory contains the React client and Express API. Run `npm ci` in each directory. Set `MONGODB_URI` in the backend and `REACT_APP_API_URL=http://localhost:5001/api` in the frontend, then run `npm start` in each.

Use `GET /api/live` for liveness and `GET /api/health` for readiness. A disconnected database returns 503. The database metadata endpoint has been retired. Product lists default to 24 items. Use `page`, `limit` (up to 60) and the returned `hasMore` flag. Run `npm test` in the backend for catalog and readiness checks.

## Local development

Serve the folder over HTTP so `localStorage` and Leaflet work as expected:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.
