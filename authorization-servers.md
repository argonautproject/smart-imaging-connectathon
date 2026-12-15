# Add images to my authorization server

Keep your client registration and token service. The reference sandbox supplies an imaging server with sample studies for your test patients.

## Connect your server

1. Open the [reference sandbox](https://imaging.argo.run/) and choose **Add images to my authorization server**. Enter your clinical FHIR base URL and check that the sandbox discovers the right authorization endpoints and grants.
2. Follow the private setup instructions so the reference imaging server can validate your tokens. Map local test patient IDs to sample studies. For Backend Services, specify which patients the service may access.
3. Add the supplied imaging endpoint to `associated_endpoints` in your clinical server’s SMART configuration. Check that a new app starting at your existing clinical URL discovers it.
4. [Try a first download](sandbox.html#try-a-first-download) with the reference viewer. Confirm that the selected patient’s images open and a request for an excluded patient is refused.

## Give app developers one place to start

[Publish a complete sandbox](register/?role=sandbox) with your app registration instructions. Credit your team for authorization and the SMART Imaging reference team for imaging. Offer one-click selection of a sample account or explain how to get test credentials privately.

If another team supplies the images, agree on the same patient IDs and token checks with them. You can [list your authorization server separately](register/?role=authorization-server) while you work on the connection.
