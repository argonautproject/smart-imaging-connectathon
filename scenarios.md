# Test scenarios

Choose either core path or both. One team can supply the client (the app requesting images), another the imaging server and another the authorization server that issues access tokens. Agree on a test patient with at least one released study and a second patient outside the grant. Use a fully released study for the first download.

<!-- paths -->

## Before either path

Start at the clinical server's base URL for Fast Healthcare Interoperability Resources (FHIR), the standard used to search health records. Read `.well-known/smart-configuration` under that URL. This document identifies the authorization endpoints and supported grants. Look for `smart-imaging-access` in `capabilities` or in an entry in `associated_endpoints`. Use the advertised imaging FHIR base for searches.

## User authorization

**Patient access is the main scenario.** A patient wants a copy of a scan in an app they choose. We’re testing how the app obtains permission and what it can retrieve.

This flow is a building block for network access, where a network might first verify someone’s identity at Identity Assurance Level 2 (IAL2). For this event the sandbox supplies a sample identity, so teams can test authorization without implementing identity proofing.

1. Register the app's exact redirect URL. Confirm `authorization_code` is supported. Start a [SMART App Launch](https://hl7.org/fhir/smart-app-launch/app-launch.html) with a one-time proof key (PKCE S256). For standalone launch request `launch/patient patient/ImagingStudy.rs` or an equivalent covering scope.
2. Select a sample account with one click. If the sandbox requires a username and password, follow its test account instructions. Complete the sandbox’s authorization steps. Exchange the code with the proof key verifier. Check the granted scopes and use the patient ID from the token response.
3. Use the shared checks below to see whether the app retrieves the patient's released images and the server refuses access to another patient's studies.

**Optional clinician extension.** Launch the app from an electronic health record with a patient chart open. Request `launch user/ImagingStudy.rs` and use the selected patient context. Repeat the shared checks under the clinician's permissions. Choose an excluded study the clinician cannot see. A clinician may have permission to see more than one patient.

## Backend Services

A service retrieves images under a prior agreement with the source organization. The service connects without a user signing in.

1. Register the service's public signing keys and agree on which test patients it may access. Keep the private key with the service. Confirm `client_credentials` is supported.
2. Follow [SMART Backend Services](https://hl7.org/fhir/smart-app-launch/backend-services.html). Sign a short-lived client assertion for the token endpoint. Request `grant_type=client_credentials` with `scope=system/ImagingStudy.rs`.
3. Supply the agreed patient ID in the search. Use the shared checks below to see whether the service retrieves the permitted study and the server refuses a request for a patient outside the agreement.

## Shared checks

1. **Find the studies.** Search `ImagingStudy?patient=123&_include=ImagingStudy:endpoint` with the access token, replacing `123` with the local test ID. Follow paging links. Confirm the expected study is present and excluded studies and their endpoints are absent.
2. **Find the image address.** Resolve the `dicom-wado-rs` Endpoint from the search results, including contained resources and Bundle entries referenced by URL or UUID. Preserve the whole `Endpoint.address` prefix. Use only trusted services in the shared authorization arrangement.
3. **Download the released study.** DICOM is the standard format for medical images. WADO-RS is the web service for fetching them. At a study endpoint append `/studies/{studyUID}`, removing `urn:oid:` from the study identifier value. If only series endpoints exist, collect the released series separately. Send the same valid bearer token on every request. Request `multipart/related; type="application/dicom"`. Verify the expected images open as DICOM objects with no added lossy compression.
4. **Retrieve one series and one instance.** Append `/series/{seriesUID}` to the study path, then `/instances/{instanceUID}` for one image. Use the series endpoint when present. Check the transfer syntax (the encoding) declared on each part. If the server cannot supply any accepted encoding for an instance, expect `406` and retry with a broader list.
5. **Check refusals.** Repeat search and retrieval without a token and with an expired token. Neither should disclose data. For patient and system grants search outside the authorized patient set and expect `403`. Try a known, fully excluded study directly and confirm no images are returned. If only part of a study is authorized, the server may return just that part or deny retrieval.
6. **Handle changes.** On `503` with `Retry-After`, wait and retry the same request. Renew expired authorization before retrying. Respect a policy denial. If the released inventory changes, repeat the search and reconcile the results. A valid change in counts or identifiers alone should not crash the client.

If something surprises you, [share a note](share.html). For more ideas, try the [additional checks](advanced.html).

The [December 10 draft of SMART Imaging Access](https://github.com/argonautproject/smart-imaging/blob/c6a7ee46340eba205cb3b6ee16d421880b8dfc75/input/pagecontent/specification.md) describes the protocol in detail.
