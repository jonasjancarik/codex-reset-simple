# Codex Resets

A simpler way to read [codex-reset.com](https://codex-reset.com/).

All reset data and forecasts come from **codex-reset.com**. That project tracks
announcements, confirms global resets and estimates the chances of another one.
This page puts those results on one screen with a countdown, local times and a
short history. It doesn’t independently verify resets or calculate probabilities.

[Open on GitHub Pages](https://jonasjancarik.github.io/codex-reset-simple/) · [Open on Cloudflare](https://codex-reset-simple.jonas-jancarik.workers.dev/)

## How to read the page

When a reset is announced, the page shows the announcement summary and score
from the [forecast feed](https://codex-reset.com/api/forecast), with a link to
the original post. The countdown runs to the deadline reported by codex-reset.com.
If it passes, the page waits for confirmation.

Without an active announcement, the page shows the 24-hour and 48-hour estimates.
We use the 48-hour estimate to choose a headline. For example, a 20% forecast
appears as **Unlikely in the next 48 hours**. The labels are ours.

| Chance within 48 hours | Headline |
| --- | --- |
| 0–24% | Unlikely |
| 25–49% | Possible |
| 50–74% | Likely |
| 75–100% | Very likely |

Recent resets come from the [timeline feed](https://codex-reset.com/api/timeline).
The list includes only global resets that codex-reset.com marks as confirmed.
For your personal limits, run `/status` in Codex.

The page checks for updates every five minutes and warns when the data is more
than 15 minutes old.

## Run locally

With Node.js 22 or later, run `node server.mjs` and open
[localhost:4377](http://localhost:4377). The server listens on all interfaces,
caches both feeds for about five minutes and keeps the last successful response
in memory if a refresh fails. Run the tests with `node --test`.

## GitHub Pages

GitHub Pages publishes the repository root from `main` after each push.
On GitHub Pages the browser loads both public feeds directly using `feed.mjs`.
This version runs independently of the Cloudflare Worker.

## Cloudflare Workers

Set `CLOUDFLARE_ACCOUNT_ID` to the target account ID.
Run `node build.mjs`, then `cf deploy --prebuilt --dry-run` and
`cf deploy --prebuilt`. The Worker serves /api alongside the static page.
