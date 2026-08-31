# Kreatica — Atelier de Création

Premium catalog / portfolio website for **Kreatica**, an *atelier de création* specialized in Judaïca, personalized gifts, 3D printing, events and B2B creations — between Israel 🇮🇱 and France 🇫🇷.

> Judaïca & créations personnalisées d’exception

This is **not** a classic e‑commerce store with online payment. Most creations are personalized / made‑to‑order, so the site is a **premium catalog + portfolio + quote‑request flow**: visitors add creations to a request, fill in a few details, and send a clean recap on **WhatsApp**.

---

## ⚠️ Before launch — replace the WhatsApp number

The entire quote/request flow sends messages to a WhatsApp number that is currently a **placeholder**.

**Replace `WHATSAPP_NUMBER` (`972XXXXXXXXX`) with the real Kreatica WhatsApp number before sending the final link to the client.**

Edit `src/config/business.ts`:

```ts
// src/config/business.ts
export const WHATSAPP_NUMBER = "972XXXXXXXXX"; // ← replace with the real number
```

Use international format, **digits only** — no `+`, no spaces.
Example for an Israeli number: `972501234567`.

While the placeholder is in place, the UI stays fully functional and shows a small developer warning on the request/quote buttons.

---

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS**
- **React** + **framer-motion** (subtle animations)
- **lucide-react** (icons)
- **react-hook-form** + **zod** (custom request form)
- Request/quote "cart" stored in **local React state + `localStorage`**
- **No backend / no database / no online payment** (V1)
- Fully deployable on **Vercel**

## Project structure

```
src/
  app/
    layout.tsx          # metadata, fonts, providers
    page.tsx            # single-page composition
    globals.css         # Tailwind + design tokens
  components/            # Header, Hero, CreationCard, RequestDrawer, …
  config/business.ts    # business info + WHATSAPP_NUMBER (⚠️ replace)
  context/              # RequestContext (cart) + CatalogContext (filters)
  data/creations.ts     # catalog data
  lib/whatsapp.ts       # WhatsApp message builder + wa.me link
public/images/          # product / gallery photos (+ logo)
```

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build & lint:

```bash
npm run lint
npm run build
```

## Images

All images live in `public/images/`. Some are Instagram catalog photos reused for the V1 demo — they are displayed elegantly (rounded corners, `object-fit: cover`, overlays), never as raw screenshots. Replace them with dedicated product photography anytime; keep the same filenames to avoid touching the code.

The Kreatica logo is at `public/images/logo-kreatica.png` and appears in the header, hero card and footer, always with its colorful accent.

## Deployment (Vercel)

- Framework preset: **Next.js**
- Build command: `npm run build`
- Install command: `npm install`
- Output directory: default (leave empty)

```bash
npx vercel --prod
```

---

© Kreatica — Atelier de Création · `@kreatica_` · King George 35, Jerusalem
