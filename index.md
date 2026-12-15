## What we'll test

Can an app use the same authorization to get a patient's clinical records and download their medical images? At this connectathon, teams that built their software independently will try it together and work through problems while everyone is online.

Bring whatever you have working. If two teams read the draft guide differently, finding out where they diverged gives us something specific to fix. Participants in the CMS Health Tech Ecosystem's **Ditch the Disk** workgroup are welcome.

## How to take part

A **sandbox** is a test environment with sample patients and images. You can bring just one component.

### Contribute to a sandbox

[Imaging servers and archives](imaging-servers.html) supply the sample studies and let apps search for and download them. [Authorization servers](authorization-servers.html) register apps and issue access tokens. If different teams provide these pieces, document how they work together so a developer knows where to start.

### Connect to a sandbox

[Patient apps, clinical viewers and backend services](clients.html) can start with the [reference sandbox](https://imaging.argo.run/build-an-app). See [where to test](directory.html) for setup instructions from each team. Try as many compatible systems as you can.

## Scenarios

Choose either path or both.

<!-- paths -->

## Before the event

- **December 18** · [Tell us](share.html) if a scenario is unclear or missing. You can [register](register/) while you're still building.
- **January 14** · Aim to publish your setup instructions and try a first connection by this date. That leaves more time on the day for questions that need both teams. You're welcome even if you're still getting set up.

## Thursday, January 21

All times are Eastern. We'll post the Zoom details here when available.

| Time | Plan |
| --- | --- |
| 10 am – noon | Meet in the main room. Each sandbox team hosts a breakout, and app teams rotate between rooms. |
| Noon – 1 pm | Take a break or keep testing independently. |
| 1 – 2 pm | Come back together to share what worked, where we got stuck and what the guide could explain better. |

We may share highlights at the February 2 CMS event.

## Ground rules

- Each imaging server team documents its own sample patients and the studies to expect. Use synthetic or de-identified data only. Each sandbox can use its own patient IDs without matching patients across organizations.
- For user authorization, we expect sandboxes to offer one-click sign-in with a sample account. If that’s impractical, document how testers can get a test username and password.
- Publish setup instructions ahead of time. If access is by invitation, explain how to request it. Keep credentials, private sandbox links and patient details out of public posts.

For coordination, use [#diagnostic-imaging on CMS Slack](https://app.slack.com/client/E09AR4N78GN/C0BMXSHU8RY). For technical questions, use [#smart on FHIR Zulip](https://chat.fhir.org/#narrow/channel/179170-smart).
