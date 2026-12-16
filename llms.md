# SMART Imaging Access Virtual Connectathon

> Thursday, January 21, 2027, 10 am to 2 pm US Eastern (15:00–19:00 UTC). Developers test whether independently built apps and servers can use a single authorization to find and retrieve medical images. Work in progress is welcome. The sections below include the event plan, implementation steps and test scenarios.

## Start here

- [Where to test](directory.html) lists public setup pages. [Connect an app](https://imaging.argo.run/s/demo) to the stable shared sandbox. Each app registers separately at the same base. Keep the optional redacted diagnostics for that registration private.
- [Test a complete sandbox](https://imaging.argo.run/client) with the reference client. To offer part of one, use a separate operator setup for an [EHR](https://imaging.argo.run/setup?mode=external-ehr), [authorization server](https://imaging.argo.run/setup?mode=external-authorization), [imaging server](https://imaging.argo.run/setup?mode=external-imaging) or [DICOMweb archive](https://imaging.argo.run/setup?mode=archive). Consult the [reference environment guide](https://imaging.argo.run/llms.txt) for current commands and examples.
- [User authorization](scenarios.html#user-authorization) uses the authorization code grant. Start with patient access. Clinician launch is optional. [SMART Backend Services](scenarios.html#backend-services) uses client credentials. Either path is enough.
- [List your team](register/) so others can find your software. Registering an OAuth client with a sandbox is a separate step, repeated for each sandbox. A team can start testing with the reference implementation before publishing anything.
- [Share feedback](share.html) if useful. A short question or observation is enough. There is no required submission or score.

## Private setup links

On the reference site, **Saved setups** exports one or all saved setups for an agent. The [reference API guide](https://imaging.argo.run/llms.txt) explains how to create a sandbox, register a client and open either returned `private_url` in a browser. Each private link grants access to the corresponding settings or diagnostics. The public setup URL goes in the event listing.

## Working with the participant list

Fetch the [current registrations as JSON](participants/index.json) when choosing a system. The top-level keys are file IDs. Each entry has a display name, contacts and a components array. Use the [JSON Schema](participants/schema.json) for exact fields and the [contribution guide](https://github.com/argonautproject/smart-imaging-connectathon/blob/main/CONTRIBUTING.md) for changes.

1. Match the component role to what the tester needs. For an app, choose one `sandbox` with `status=up`. It includes both authorization and imaging. For a sandbox, choose a `client`. Entries marked `imaging-server`, `authorization-server`, `ehr` or `archive` are individual components. Do not assume they work together or offer a complete environment. A component’s optional `counterpart` identifies a need, plans to use a reference service or an existing arrangement. It never provisions a service.
2. Only offer ready clients or complete ready sandboxes as test targets. The values `not-yet` and `broken` indicate a team is preparing or temporarily unavailable. In `authModes`, `patient` is patient access, `user` is clinician access and `system` is Backend Services. A shared mode suggests a possible test, without guaranteeing compatibility.
3. Use `devDocsUrl` and `instructions` for setup, `fhirBaseUrl` for discovery when supplied, `clientRegistration` for app registration and `samplePatients` for test accounts and expected results.
4. For troubleshooting, the last successful step, HTTP status and redacted request path help identify where the two systems diverged.

## Preparing a listing

Start with a public display name, one contact and a named component. Software teams can register as `not-yet`. For `up`, include supported access modes, a developer guide and connection instructions. When two teams combine servers, update one listing to `sandbox` and credit them in `imagingBy`, `authorizationBy`, `ehrBy` and `archiveBy` as applicable. Complete sandboxes also supply the public FHIR base or setup page, client registration method and directions for choosing a test patient. Mention invitation requirements. A public setup page can point testers to a private sign-up process.

Use the listing form to check the listing and open GitHub with the proposed file. For an update, load the existing entry and paste the revised JSON into the GitHub editor. Teams without GitHub can send the public JSON to a maintainer in the event Slack channel.

## Helping a team debug

Find the first step where expectations differ. If discovery works but search is empty, check the patient context, imaging base and released studies for that sandbox. If search works but retrieval fails, check the chosen Endpoint, preserved URL prefix, token validity and accepted encodings. Compare against the reference implementation by changing one component at a time. State what was observed separately from guesses about the cause.
