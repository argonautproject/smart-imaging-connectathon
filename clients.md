# Connect an app or service

You can start testing before you list your team. Each sandbox has its own way to register a client and its own sample patients.

## Try the reference sandbox

1. [Create a sandbox](https://imaging.argo.run/build-an-app). Keep the address private. Use the clinical FHIR base URL it supplies as the starting point for your app.
2. **For patient access**, register your app's redirect URL. Select the Josh Example account and look for a study. Try Robin Example to see how your app handles a patient with no studies.
3. **For Backend Services**, register your service’s public key, select an allowed patient and request an access token. Search for that patient’s studies.

Choose whichever [authorization scenario](scenarios.html) applies. Open an image, then try a full download and check what happens when access is denied.

## Try another team's sandbox

Choose a [sandbox that's ready to test](directory.html#sandboxes) and follow its setup instructions. Use its own client ID, starting URL and sample patients. If it requires an invitation, request one before January 21.

## Let others test with your app

[List your app or service](register/?role=client). Tell server teams how to launch or install it and how to add their sandbox. Include redirect URLs or public key instructions and the permissions your app requests. If only your team can run the app, say how to arrange a test.
