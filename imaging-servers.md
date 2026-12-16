# Add authorization to my imaging server

Keep the images on your server. The reference sandbox gives apps a starting URL, registers clients and issues tokens that your imaging server can check.

## Connect your server

1. [Add authorization to your imaging server](https://imaging.argo.run/setup?mode=external-imaging). Enter your imaging FHIR base and the public keys your service will use to request an introspection bearer.
2. Map the clinical patient’s absolute URL to a local test record and identify a study that account can retrieve.
3. Follow the [token and policy checks](advanced.html#token-validation-and-local-policy) for both search and download. Check the issuer, audience, permissions, patient context and expiry. Keep validation credentials with your server.
4. Start at the new clinical FHIR base. Check that its SMART configuration points to your imaging server in `associated_endpoints`. [Try a first download](sandbox.html#try-a-first-download) and confirm an unauthorized request returns no images.

## Give app developers one place to start

[Publish a complete sandbox](register/?role=sandbox). Use the public setup page from the reference sandbox. Credit your team for imaging and the SMART Imaging reference team for authorization. Keep the operator link private.

If another team supplies authorization, agree on the same patient IDs and token checks with them. You can [list your imaging server separately](register/?role=imaging-server) while you work on the connection. If you supply storage behind an imaging server, [list your archive](register/?role=archive).
