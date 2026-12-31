# Codex Resets

[Open on GitHub Pages](https://jonasjancarik.github.io/codex-reset-simple/) · [Open on Cloudflare](https://codex-reset-simple.jonas-jancarik.workers.dev/)

Check when Codex last reset globally and whether another reset has been announced.
The tracker uses the public [codex-reset.com](https://codex-reset.com/) forecast
and timeline. It refreshes every five minutes and displays times in your time zone.

## Run locally

Run `node server.mjs` with Node 22+ and visit http://localhost:4377.
The server listens on all interfaces. It caches the public codex-reset.com
forecast and timeline for about five minutes. Open pages poll every five minutes.
Failed refreshes retain the last successful snapshot in memory. Data older than
15 minutes is marked stale. Times follow the viewer’s device.

## Reading the forecast

Only confirmed global events appear in history. Expected times come from
the tracker’s interpretation of announcements. Personal limits are separate.

Active announcements show the tracker’s summary, a link to the original post,
and its estimated chance until the announced window ends.

Announced deadlines show the remaining time rounded up to minutes or hours,
with the local date and time together below. Afterward the page waits for confirmation.

When there is no announcement the 48-hour forecast determines the headline.
The bands start at 0% (unlikely), 25% (possible), 50% (likely) and 75%
(very likely). Announcements take priority. Run tests with `node --test`.

## GitHub Pages

GitHub Pages publishes the repository root from `main` after each push.
On GitHub Pages the browser loads both public feeds directly using `feed.mjs`.
This version runs independently of the Cloudflare Worker.

## Cloudflare Workers

Set `CLOUDFLARE_ACCOUNT_ID` to the target account ID.
Run `node build.mjs`, then `cf deploy --prebuilt --dry-run` and
`cf deploy --prebuilt`. The Worker serves /api alongside the static page.
