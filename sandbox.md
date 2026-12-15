# Set up a sandbox

An app developer needs one place to start. From there they should be able to register an app, get an access token and download a sample study. If you operate one server, the [reference sandbox](https://imaging.argo.run/) can supply the other.

## What do you have?

- **Both imaging and authorization.** [Try a first download](sandbox.html#try-a-first-download) with the reference viewer.
- **An imaging server.** [Add authorization to my imaging server](imaging-servers.html). Your team supplies the studies and images.
- **An authorization server.** [Add images to my authorization server](authorization-servers.html). Use your own test accounts with reference studies.

If you’d like to connect with another team instead, [list yours](register/) or ask in [#diagnostic-imaging on Slack](https://app.slack.com/client/E09AR4N78GN/C0BMXSHU8RY). Say which part you have and whether you want to test patient access, Backend Services or both.

## Try a first download

1. **Pick a sample study.** Write down how to select its sample patient, the study date and which images you expect. Choose an account that has access to the whole study.
2. **Start where another developer will start.** Open your public instructions in a fresh browser profile. Follow them to get the clinical FHIR base URL. FHIR is the standard apps use to search for records.
3. **[Try my sandbox with the viewer](https://imaging.argo.run/build-a-server).** For patient access, register the redirect URL shown by the viewer. For Backend Services, register the viewer’s public key and grant access to the sample patient.
4. **Open the study.** Check that the viewer finds the study and opens an image. Try the [shared checks](scenarios.html#shared-checks) for a full download and a request that should be refused.

## If you get stuck

- **The app can't find the imaging server.** Check the clinical server's SMART configuration. It should advertise imaging on that server or point to the separate imaging server.
- **The app gets a token but finds no studies.** Compare the patient ID and permissions in the grant with the patient and study you selected. For Backend Services, check which patient the service searched for.
- **The app finds the study but can't retrieve it.** Compare the full image address returned by the search with the request the app sent. Confirm the image server accepts the same token. Keep tokens and private URLs out of public messages.

## Publish one listing

[Add or update your listing](register/?role=sandbox). If you previously listed just one server, edit that entry and select **Complete sandbox**. Credit both teams, add one set of connection instructions and select **Ready to test** when other developers can try it. If the two teams listed their parts separately, agree on who will maintain the shared listing.

Link to public setup instructions. If each tester gets a private sandbox, link to the page where they create one. For invitation-only access, say who can provide an invitation.
