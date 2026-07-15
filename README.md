# Vikas Publication — The Handwriting Project

A simple, single-page landing site for Vikas Publication, linking visitors straight to WhatsApp.

## What's inside

- **Pen & book logo** with a pop-in + pulse animation
- **Vikas Publication** brand name and short bio about the Handwriting Project
- Animated **WhatsApp** banner (slides in on load)
- **Join Us** button that opens a WhatsApp chat with a pre-filled message

## Files

```
├── index.html      # Page markup
├── style.css        # All styling and animations
├── script.js         # Small interactive touches (button click log, animation re-trigger)
├── package.json      # Project metadata + local dev script
├── vercel.json       # Static deployment config for Vercel
└── assets/           # Extra images/icons (currently empty — add your own here)
```

## Run locally

No build step needed — it's a static site.

```bash
npm start
```

This runs `npx serve .` and opens the site at `http://localhost:3000`.

Or just open `index.html` directly in a browser.

## Deploy to Vercel

1. Push this folder to a GitHub repo (or drag-and-drop it into the Vercel dashboard).
2. Import the project in [Vercel](https://vercel.com/new).
3. Vercel will detect `vercel.json` and deploy it as a static site — no build command needed.

## Updating the WhatsApp number

Open `index.html` and edit the `href` on the **Join Us** button:

```html
<a class="btn-primary" id="joinBtn" href="https://wa.me/916281998364?text=*HELLO" ...>
```

Format: `https://wa.me/<countrycode><number>?text=<message>` — no `+`, no spaces, no trailing slash.
