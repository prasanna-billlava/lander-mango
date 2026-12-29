# Kesari Grove lander

A one-page site built with [Next.js](https://nextjs.org), exported as static files and
deployed to GitHub Pages by GitHub Actions.

## Automatic deploys

Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).
You can also start it by hand: Actions > Deploy to GitHub Pages > Run workflow.

This needs one setting, once: Settings > Pages > Source: **GitHub Actions**. If a deploy
ran before that and failed, open it in Actions and choose Re-run all jobs.

## Run it locally

Needs [Node.js](https://nodejs.org) 20.9 or newer. Run `npm install`, then `npm run dev`,
and open http://localhost:4324

## Change it

- Words, prices and contact details: `data/site.ts` (all sample content)
- Colours: the top of `app/globals.css`
- Page layout: `app/page.tsx`
