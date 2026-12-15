# Imaging servers and archives

Your software helps an app find studies and retrieve the images. If you operate an archive behind a separate web service, name the team providing that service so testers know where to start.

## What client teams need

Publish the clinical FHIR (Fast Healthcare Interoperability Resources) starting URL or a public page for creating a sandbox. Give the authorization server's registration steps, supported access paths, sample patient instructions, expected studies and available modalities. If access requires an invitation, say who to contact and how long setup takes. Explain any browser or network restrictions.

## Try a connection

1. Prepare a released study with multiple series and another study that access policy excludes. Check that search returns the right image endpoints.
2. [Register the reference viewer and run the server check](https://imaging.argo.run/build-a-server). For a browser app, allow its origin to read discovery, search and image responses.
3. Run the [shared checks](scenarios.html#shared-checks) with each compatible client. Compare what the archive released with what the client received.

[Register your server](register/?role=imaging-server) or [list an archive](register/?role=archive).
