<div align="center">
  <img src="icons/icon-192.png" width="80" height="80" alt="">
  <h1>PlexPoint</h1>
  <p><strong>Your hub for movies, TV shows and anime on Plex.</strong></p>
  <p>
    <a href="https://plexpoint.uk/"><strong>Visit PlexPoint</strong></a>
    &nbsp;·&nbsp;
    <a href="https://plexpoint.uk/movies">Explore the library</a>
    &nbsp;·&nbsp;
    <a href="https://plexpoint.uk/account/">My account</a>
  </p>
</div>

<a href="https://plexpoint.uk/">
  <img src=".github/media/plexpoint-home.webp" width="1440" height="900" alt="The PlexPoint homepage with library previews on desktop, tablet and phone">
</a>

## What you can do

- **Find something to watch.** Browse movies, TV shows and anime in the PlexPoint library.
- **Request a title.** Ask for a film or series you’d like to see added.
- **Manage your membership.** Sign in with Plex to see your plan, billing, activity and referrals in one place.

## Run it locally

Use Node.js 22 or newer:

```sh
npm ci
npm run dev
```

Open the local URL printed by Wrangler. The dev command builds the site and applies migrations to a local Cloudflare D1 database. Live Plex and request features require their own service configuration.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into `dist/` and regenerates the Pages worker. |
| `npm test` | Runs the portal tests. |
| `npm run test:build` | Verifies the build output. Run it after building. |
| `npm run test:browser` | Runs the Playwright tests. Install Chromium first with `npx playwright install chromium`. |

## Where to look

| Area | Source |
| --- | --- |
| Homepage and account portal | [`index.html`](index.html), [`account/`](account/), [`assets/`](assets/) |
| Plex and portal APIs | [`functions/`](functions/) |
| Database schema and changes | [`migrations/`](migrations/) |
| Build and local setup | [`scripts/`](scripts/) |
