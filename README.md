# Kesari Grove lander

A one-page site built with [Next.js](https://nextjs.org), exported as static files and
hosted on Vercel: https://lander-mango.vercel.app

## Automatic deploys

The Vercel project is linked to this repository. Every push to `main` builds and publishes
the site.

## Run it locally

Needs [Node.js](https://nodejs.org) 20.9 or newer. Run `npm install`, then `npm run dev`,
and open http://localhost:4324

## Change it

- Words, prices and contact details: `data/site.ts` (all sample content)
- Colours: the top of `app/globals.css`
- Page layout: `app/page.tsx`
