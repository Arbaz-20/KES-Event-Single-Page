# KES Samrat Championship Trophy 2027 — Event Website

A one-page website for the **KES Samrat Championship Trophy**, organised by
**Khar Education Society (KES)**, Khar West, Mumbai.

- **Dates:** 5th, 6th, 7th & 8th January 2027
- **Venue:** Swami Vivekanand Rd (S.V. Road), Khar West, Mumbai 400052 (next to Khar Police Station)

The site shows the event's dates, venue, contact numbers and social links. It also has
a live countdown to the opening and "Register Now" buttons that open the registration form.

---

## Tech stack

| Part        | What is used                                             |
| ----------- | -------------------------------------------------------- |
| Framework   | [Next.js 15](https://nextjs.org/) (App Router)           |
| UI          | React 19 + TypeScript                                    |
| Styling     | Plain CSS in `app/globals.css` (no CSS framework)        |
| Fonts       | Cinzel (headings) and DM Sans (body), via `next/font`    |
| Images      | `next/image`, logos served from `public/`                |

---

## Getting started

You need **Node.js 18.18 or newer** (Node 20+ recommended).

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start the development server
npm run dev
```

Then open <http://localhost:3000>. The page reloads automatically when you save a file.

### Other commands

| Command         | What it does                                          |
| --------------- | ----------------------------------------------------- |
| `npm run dev`   | Runs the site locally for development                 |
| `npm run build` | Builds an optimised production version into `.next/`  |
| `npm run start` | Serves the production build (run `build` first)       |

---

## Project structure

```
Soniya_mam/
├── app/
│   ├── layout.tsx       # Page <head>: title, description, fonts, favicon, social-share image
│   ├── page.tsx         # The whole page: hero, Event Info, Contact, CTA, footer
│   └── globals.css      # All styles, colours and animations
├── components/
│   ├── Navbar.tsx       # Sticky top bar (logo, section links, Register button)
│   ├── Countdown.tsx    # Live countdown → "LIVE now" → "Thank you" after the event
│   ├── Reveal.tsx       # Fade/slide-in animation when a section scrolls into view
│   └── Icons.tsx        # Inline SVG icons (calendar, pin, phone, Instagram, …)
├── lib/
│   └── event.ts         # ⭐ ALL event details — edit this file to update the content
├── public/
│   ├── kes-logo.png     # KES college logo (navbar, footer, favicon)
│   └── samrat-logo.png  # Samrat Trophy logo (hero, social-share image)
├── assets/              # Original source images (before background removal)
└── scripts/
    └── cutout.py        # One-off script that removed the black background from the logos
```

---

## Updating the content

Almost everything on the page comes from **`lib/event.ts`**. Change a value there, save, and
the page updates in every place that value appears.

| What you want to change              | Field in `lib/event.ts`                     |
| ------------------------------------ | ------------------------------------------- |
| Event / organiser name               | `name`, `fullName`, `organiser`             |
| Countdown start and end              | `startsAt`, `endsAt` (Indian time, `+05:30`) |
| Date text and the day chips          | `dateLabel`, `days`, `month`                |
| Venue address shown on the page      | `venue.address`, `venue.short`              |
| Google Maps location                 | `venue.mapsQuery`, `venue.lat`, `venue.lng` |
| Registration form link               | `links.register`                            |
| Instagram / Facebook / website       | `links.instagram`, `links.facebook`, `links.website` |
| Contact people and phone numbers     | `contacts`                                  |

**Not in `lib/event.ts`** — edit these directly if they change:

- The hero chip text **"5 – 8 Jan 2027"** is written in `app/page.tsx`.
- The browser tab title, description and share preview are in `app/layout.tsx`.
- The footer motto *"Tamaso Mā Jyotirgamaya"* is in `app/page.tsx`.

### How the Google Maps link works

The **"Open in Google Maps"** button (Venue card) and the pin icon in the footer both use
`venue.mapsUrl`. It is built automatically from three fields:

```ts
lat: 19.0717,
lng: 72.8341,
mapsQuery: "Khar Education Society, Swami Vivekanand Rd, Khar West, Mumbai, Maharashtra 400052",
```

which produces a link like:

```
https://www.google.com/maps/search/<mapsQuery>/@19.0717,72.8341,17z
```

- **`mapsQuery`** (the address) is what Google searches for, so it decides where the **pin** lands.
- **`lat` / `lng`** (the coordinates) decide where the map is **centred** and the zoom level (`17z`).

The coordinates are approximate for the Khar West area, so the address does the precise
pinning. To move the pin, edit `mapsQuery`; to change the starting view, edit `lat` / `lng`.

### How the countdown behaves

`components/Countdown.tsx` reads `startsAt` and `endsAt` and switches automatically:

1. **Before the event** — counts down days / hours / minutes / seconds.
2. **During the event** — shows *"The championship is LIVE now!"*.
3. **After the event** — shows *"Thank you for making Samrat 2027 a grand success!"*.

The opening time is currently a placeholder (`09:00` IST on 5 Jan 2027). Update `startsAt` once
the real time is confirmed.

---

## Page sections

1. **Hero** — Samrat logo, dates and venue chips, Register / Event Details buttons, countdown.
2. **Event Info** (`#event`) — Date card, Venue card with Google Maps link, Stay Connected card.
3. **Contact Details** (`#contact`) — Contact cards with tap-to-call buttons.
4. **Call to action** — Final "Register Now" banner.
5. **Footer** — KES logo, social icons, copyright.

---

## Replacing the logos

Put new images in `public/` using the same file names (`kes-logo.png`, `samrat-logo.png`).
If an image's shape changes, also update its `width` / `height` in `app/page.tsx`,
`components/Navbar.tsx`, or both.

If a new logo has a solid black background, `scripts/cutout.py` can remove it
(needs Python with Pillow: `pip install pillow`):

```bash
python scripts/cutout.py "assets/center image.jpeg" public/samrat-logo.png assets/college_logo.jpeg public/kes-logo.png
```

---

## Deploying

The site is a standard Next.js app, so it can go on any host that supports Next.js:

- **Vercel** (simplest): import the project, keep the default settings, and deploy.
- **Any Node server:** run `npm install`, `npm run build`, then `npm run start` (port 3000 by default).
