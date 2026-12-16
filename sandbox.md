# Set up a sandbox

Give app developers one public page where they can learn how to register a client, get an access token and download a sample study. If your team supplies only one part, connect it to the reference services in a separate test environment. Your changes won’t affect the [shared app sandbox](https://imaging.argo.run/s/demo).

If you supply several services, [select them together](https://imaging.argo.run/setup). The instructions adapt to your choices. **Saved setups** reopens your private settings in this browser. Share only the public setup link.

## What do you have?

- **A complete sandbox.** [Try a first download](sandbox.html#try-a-first-download) with the reference client.
- **An imaging server.** [Add authorization](imaging-servers.html) and serve your own studies.
- **An authorization server.** [Add images](authorization-servers.html) for your test patients.
- **An electronic health record (EHR).** [Connect your clinical FHIR server](sandbox.html#clinical-ehr) and supply one sample patient with studies.
- **A DICOMweb archive.** [Offer one sample study](sandbox.html#dicomweb-archive) through the reference gateway.

## Clinical EHR

[Set up your EHR](https://imaging.argo.run/setup?mode=external-ehr). Enter your clinical FHIR base and open **Preview SMART configuration**. Create the sandbox, download the final JSON and serve it at `{clinicalBase}/.well-known/smart-configuration`. Choose **Check published discovery** and use the supplied sample patient or map an existing patient ID. Additional test cases are optional. The EHR can run separately from either service. Check that the grant, search and returned study all identify the same clinical patient.

## DICOMweb archive

[Connect your archive](https://imaging.argo.run/setup?mode=archive). Enter the archive URL, choose how the gateway authenticates and select the sample CT or enter one approved Study Instance UID. The host must approve the archive origin before testing. Keep credentials in private setup.

The reference gateway reads the study metadata and serves its images using the connection you configured. The app connects to the gateway, which checks the app’s token and limits access to the mapped study. Confirm that requests for another study stop at the gateway. Credit your team for the archive and the reference team for the imaging server.

## Try a first download

1. Choose a sample account and a study it can retrieve. Note which images you expect.
2. Open your public instructions in a fresh browser profile. Use them to find the clinical FHIR base, the starting address for apps.
3. [Open the reference client](https://imaging.argo.run/client). For a public app, register the redirect URL. For a confidential app, register both that URL and the public key. Backend Services needs only the key. Enter the assigned client ID and connect.
4. Open the expected image. Try the [shared checks](scenarios.html#shared-checks) for a full study and a request that should be refused.

## Publish one listing

[Add or update your listing](register/?role=sandbox). If you listed an individual component earlier, switch it to **Complete sandbox**. Credit each team, link to public setup instructions and select **Ready to test** once another developer can use them. Explain how to request an invitation if needed. Keep operator links, keys and private logs out of the listing.
