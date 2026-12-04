# Aurel Estates — Luxury Real Estate Frontend

A responsive React + Vite frontend concept for a global luxury property marketplace.

## Requirements
- Node.js 20.19+ or 22.12+
- npm (included with Node.js)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Included interactions
- Search properties by residence, city, or country
- Filter by property type
- Sort by price
- Save and view favourite properties (in-memory for this demo)
- Open property detail views
- Open and submit a demo enquiry form
- Responsive mobile navigation
- Destination cards that filter the property collection

## Important production notes
This is a frontend prototype. The property inventory is sample data in `src/main.jsx`; enquiry submission and newsletter signup are demo-only and do not send data to a server. Before launch, connect a secure backend/CRM, persistent accounts and favourites, verified property data, server-side validation, consent/privacy flows, analytics, and production hosting.

Property photography is loaded from Unsplash image URLs and Google Fonts are loaded remotely. Replace these with licensed, optimized assets and self-hosted fonts as appropriate for a production deployment.

## Dependency hygiene
Dependencies are limited to React, React DOM, Vite, and Lucide icons. Review package changes before installing and run `npm audit` after installation.
