# Add images to my authorization server

Keep your client registration and token service. The reference sandbox supplies an imaging server with sample studies for your test patients.

## Connect your server

1. [Add images to your authorization server](https://imaging.argo.run/setup?mode=external-authorization). Enter your issuer, authorization, token and introspection URLs. Supply your clinical FHIR base if you have one, or use the reference patient records.
2. Set up [token validation](advanced.html#token-validation-and-local-policy) with the reference imaging server. Register the imaging service’s public key for the agreed introspection scope. Return the absolute clinical patient URL in the imaging grant. For Backend Services, identify the approved client and patient.
3. If you host clinical records, add the supplied imaging endpoint to `associated_endpoints` in your clinical server’s SMART configuration. Check that a new app starting at your existing clinical URL discovers it.
4. [Try a first download](sandbox.html#try-a-first-download) with the reference client. Confirm that the selected patient’s images open and a request for an excluded patient is refused.

## Give app developers one place to start

[Publish a complete sandbox](register/?role=sandbox) with your app registration instructions. Credit your team for authorization and the SMART Imaging reference team for imaging. Offer one-click selection of a sample account or explain how to get test credentials privately.

If another team supplies the images, agree on the same patient IDs and token checks with them. You can [list your authorization server separately](register/?role=authorization-server) while you work on the connection.
