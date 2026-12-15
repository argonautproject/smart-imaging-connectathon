# SMART Imaging Access Virtual Connectathon

[Event site](https://argonautproject.github.io/smart-imaging-connectathon/) · [Registration guide](CONTRIBUTING.md)

Run `bun install --frozen-lockfile`, `bun run check` and `bun run build`. Serve `_site/` with any static HTTP server. Run `bun run browser` with Chromium installed (set `CHROME` to override the executable). Set `SITE` to a deployed URL ending in a slash to check it instead.

The Markdown pages, navigation and directory are assembled by `scripts/build.js`. Pages and assets use relative links so the same output can be served at a domain root. The browser form and build share the participant schema and validation in `shared.js`. The structure follows the [SMART Health Check-in Connectathon](https://github.com/smart-health-checkin/connectathon).

The Pages workflow deploys main and refreshes reports on issue changes. Set `GITHUB_TOKEN` for a local build with live results. Offline builds show possible pairings with no reports. The latest open report per client, imaging server and scenario wins. The authorization server is recorded inside each report. Closing a report reveals the previous open report. Keep component names stable because reports identify products by registration ID and name.

To change hosting, update the issue form and these documentation links. Configure GitHub Pages to use GitHub Actions. No custom domain is configured.
