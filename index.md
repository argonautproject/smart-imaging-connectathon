## What we'll test

Can your app find a study on another team's server and download the images with the same access token?

Bring whatever you have working. If your app lists the studies but can't open the images, you and the server team can trace the request together. If you read the [draft guide](https://github.com/argonautproject/smart-imaging/blob/c6a7ee46340eba205cb3b6ee16d421880b8dfc75/input/pagecontent/specification.md) differently, tell us where a clearer example would help.

Participants in the CMS Health Tech Ecosystem's **Ditch the Disk** workgroup are welcome.

## How to take part

A **sandbox** is a test environment with sample patients and images. You can bring just one component.

### Contribute to a sandbox

[Imaging servers and archives](imaging-servers.html) supply the sample studies and let apps search for and download them. [Authorization servers](authorization-servers.html) register apps and issue access tokens. If another team issues the tokens your imaging server accepts, link to their app registration instructions.

### Connect to a sandbox

[Patient apps, clinical viewers and backend services](clients.html) can start with the [reference sandbox](https://imaging.argo.run/build-an-app). See [where to test](directory.html) for setup instructions from each team. Try as many compatible systems as you can.

## Scenarios

Choose either path or both.

<!-- paths -->

## Before the event

[List your team](register/) while you're still building. Aim to publish setup instructions and try a first connection by **January 14**. If you're still setting up on January 21, join a breakout and ask for help.

## Thursday, January 21

All times are Eastern. We'll post the Zoom details here when available.

| Time | Plan |
| --- | --- |
| 10 am – noon | Meet in the main room. Each sandbox team hosts a breakout, and app teams rotate between rooms. |
| Noon – 1 pm | Take a break or keep testing independently. |
| 1 – 2 pm | Come back together to share what worked, where we got stuck and what the guide could explain better. |

## Ground rules

- Each imaging server team documents its own sample patients and the studies to expect. Use synthetic or de-identified data only. Each sandbox can use its own patient IDs without matching patients across organizations.
- For user authorization, we expect sandboxes to offer one-click sign-in with a sample account. If that’s impractical, document how testers can get a test username and password.
- Publish setup instructions ahead of time. If access is by invitation, explain how to request it. Keep credentials, private sandbox links and patient details out of public posts.

For coordination, use [#diagnostic-imaging on CMS Slack](https://app.slack.com/client/E09AR4N78GN/C0BMXSHU8RY). For technical questions, use [#smart on FHIR Zulip](https://chat.fhir.org/#narrow/channel/179170-smart).
