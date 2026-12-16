# SMART Imaging Access Virtual Connectathon

[Event site](https://imaging-connectathon.argo.run/) · [Listing guide](CONTRIBUTING.md)

Run `bun install --frozen-lockfile`, `bun run check` and `bun run build`. Serve `_site/` with any static HTTP server. Run `bun run browser` with Chromium installed (set `CHROME` to override the executable). Set `SITE` to a deployed URL ending in a slash to check it instead.

The Markdown pages, navigation and directory are assembled by `scripts/build.js`. Pages and assets use relative links so the same output can be served at a domain root. The browser form and build share the participant schema and validation in `shared.js`. The structure follows the [SMART Health Check-in Connectathon](https://github.com/smart-health-checkin/connectathon).

The Pages workflow deploys main. Where to test lists setup instructions and availability. The former results URL redirects to Share feedback.

The build assembles `llms.txt` from the event pages and `llms.md`. Participant-supplied text stays in the linked JSON directory. Set `SITE_URL` to the public base URL with a trailing slash if hosting changes. Update the links in these documents as well.

## Reference environment links

Apps use the shared [reference sandbox](https://imaging.argo.run/s/demo). The [reference client](https://imaging.argo.run/client) connects to complete sandboxes. The server guides link to separate operator setup pages for EHRs, imaging servers, authorization servers and DICOMweb archives. Listing a component changes only public event metadata. The reference environment handles provisioning, private controls and testing.
