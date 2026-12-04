# Hosted clock

The public full-page view is deployed to Vercel's `musical-clock` project in
the `rydercalmdown` team. Its domain is `clock.rydercalmdown.com`. The personal
website's `/musical-clock` path permanently redirects there; that redirect
lives in `ryderdamen/com_rydercalmdown_next/next.config.mjs`.

Vercel builds the public GitHub repository's `main` branch using `vercel.json`.
Production deployments can be requested through the authenticated Vercel
deployment API with this repository's Git source and the intended commit.
The team integration cannot currently link this repository for automatic
push deployments; the current deployment was requested directly from Git.
Do not assume a push alone updates production until that integration is linked.

The root route chooses the standalone clock when `VERCEL=1`; `/view` provides
the same view locally. It has no settings cog, debug controls or remote polling.
The local TV command API is disabled on Vercel. Song settings/audio stay in each
browser's own database; no user's browser library is uploaded to a server.
The browser may require an initial click to allow sound.

When the video iris reveals a song, its title, artist and YouTube button appear
below the dial. After playback, that credit becomes Last Song for ten real
minutes, or until the next revealed song replaces it. This card is exclusive
to the hosted view; desktop windows remain clock-only.

DNS and the Vercel domain are tracked in the infrastructure repository:
`digital_ocean/musical_clock.tf` and `vercel/music_clock.tf`. DNS activation
requires the prepared CNAME to be applied. A successful Vercel build or domain
ownership verification alone does not mean DNS is serving the site yet.

The web deployment is independent of native installer publishing. Desktop
version 1.4.0 remains in preparation and must not be released until Ryder
explicitly approves it after song calibration and platform verification.
