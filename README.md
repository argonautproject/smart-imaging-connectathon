# SMART Imaging Access Virtual Connectathon

[Event site](https://argonautproject.github.io/smart-imaging-connectathon/) · [Listing guide](CONTRIBUTING.md)

Run `bun install --frozen-lockfile`, `bun run check` and `bun run build`. Serve `_site/` with any static HTTP server. Run `bun run browser` with Chromium installed (set `CHROME` to override the executable). Set `SITE` to a deployed URL ending in a slash to check it instead.

The Markdown pages, navigation and directory are assembled by `scripts/build.js`. Pages and assets use relative links so the same output can be served at a domain root. The browser form and build share the participant schema and validation in `shared.js`. The structure follows the [SMART Health Check-in Connectathon](https://github.com/smart-health-checkin/connectathon).

The Pages workflow deploys main. Where to test lists setup instructions and availability. The former results URL redirects to Share feedback.

The build assembles `llms.txt` from the event pages and `llms.md`. Participant-supplied text stays in the linked JSON directory. Set `SITE_URL` to the public base URL with a trailing slash if hosting changes. Update the links in these documents as well.

## Reference environment links

The component guides use the action names planned for the new reference environment. Both start at https://imaging.argo.run/. Keep the app and viewer setup links in the reference entry, role guides and agent guide synchronized when the new environment ships. Listing a component changes only public event metadata. The reference environment handles provisioning, private operator controls and testing.
