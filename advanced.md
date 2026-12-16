# Additional checks

After a [core scenario](scenarios.html), try any of these checks that apply to your setup.

## Can separate servers share one authorization?

Connect an authorization server to another team's imaging server. Agree on trusted issuers, audiences, token validation and patient references. Advertise the imaging service through `associated_endpoints`. Validate the token by introspection or signature and claims checks. Confirm one grant reaches both search and retrieval and that both enforce the same restrictions.

## Token validation and local policy

Authorization and FHIR servers agree on the details of their interface. The reference sandbox starts with [SMART token introspection](https://hl7.org/fhir/smart-app-launch/token-introspection.html). The imaging server uses SMART Backend Services with `private_key_jwt` at the token endpoint to request the agreed sandbox scope `system/introspect`. It sends that service token as the bearer credential and the original app token in the `token` form field at introspection. Direct signed assertions at introspection require a separate agreement.

An active token identifies the grant. Teams agree on local rules for releasing studies. For example, a patient may see two studies and their guardian only one. Request `openid fhirUser` for identity tests. Verify the absolute Patient or RelatedPerson URL from introspection and the guardian relationship using separately authorized reads. For a backend service, check the client’s permitted patients and studies.

A separately operated DICOMweb service also needs an agreement about token checks and study restrictions. The reference gateway checks the bearer and signs a five-minute assertion in the image address that binds the study, patient, client, actor, permissions and retrieval service. Preserve its entire prefix. Test that the address alone grants no access and a fresh valid token for the same context still works before the address expires.

## Can a report lead to the right scan?

Request permission to read `DiagnosticReport` on the clinical server. Take the Study Instance UID from a sample report and search by `patient` and `identifier=urn:dicom:uid|urn:oid:…` on the imaging server. Compare the returned study to the report. If both teams support accession search, try that too and account for multiple matches.

On the [reference client](https://imaging.argo.run/client), choose patient access and select `sam-example`. Open the clinical report on the May chest X-ray, then compare it with the June follow-up. Each accession and Study Instance UID should match its own images. The imaging-only Backend Services grant omits reports.

## Can the client read a large study?

Choose a CT or magnetic resonance study with several series. Compare default retrieval with an explicit list of supported lossless transfer syntaxes. Check each part's encoding and any recorded prior lossy compression. Confirm the client can open the released series. If available, try a rendered preview separately.
