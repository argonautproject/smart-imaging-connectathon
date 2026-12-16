# Connect an app or service

[Open the shared reference sandbox](https://imaging.argo.run/s/demo). Everyone starts at the same public URL. You can try it before listing your team.

## Try a first download

1. Copy the clinical FHIR base from the setup page. FHIR is the standard apps use to search for health records.
2. **For patient access**, register your redirect URL and, for a confidential app, your public key. Choose the sample account with studies. **For Backend Services**, register your public key and choose a permitted test patient.
3. Follow the [scenario](scenarios.html) for your app. Search for studies using the clinical patient’s full URL. Open one image, then download the study. Check what happens when you request a study outside the grant.

On the reference site, open **Saved setups** in the same browser to return to a registration. Check the last request, match its ID to your server log or try a controlled error for that client. Keep the log, your management link, tokens and signed image addresses private.

## More tests

The default imaging server refers to patients at the clinical server. Under **More tests**, try the [other examples](scenarios.html#more-tests) to check that your app uses the right patient for each endpoint.

## Try another team's sandbox

Choose a [sandbox that's ready to test](directory.html#sandboxes). Follow that team’s registration instructions and use its patient examples. If access is by invitation, request it before January 21.

## Let others test with your app

[List your app or service](register/?role=client). Explain how to launch it, add a sandbox and register the redirect URL or public key. If only your team can run the app, say how to arrange a test.
