# Authorization servers and EHRs

Your authorization server issues the token an app uses for records and images. An electronic health record (EHR) can also launch a clinician's app.

## What client and imaging server teams need

Publish a starting URL, supported grants, scopes and instructions for registering a redirect URL or public signing key. Offer one-click sign-in with a sample account where possible. Otherwise, document how to get a test username and password privately. For Backend Services, explain how to request prior approval. Name the imaging service that accepts your tokens and explain how its team can validate them.

## Try a connection

1. Check that the discovery document advertises the right grant and imaging endpoint. Agree with the imaging team on patient IDs and access policy.
2. Use the [reference viewer setup](https://imaging.argo.run/build-a-server) to register a test client. For a service, agree on a limited patient set.
3. Run your [chosen path](scenarios.html) with each compatible client. Verify the granted scopes and confirm the same token works at both search and retrieval.

[Register your authorization server](register/?role=authorization-server).
