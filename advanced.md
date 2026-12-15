# Additional checks

After a [core scenario](scenarios.html), try any of these checks that apply to your setup. Include your observations in the same run report.

## Can separate servers share one authorization?

Connect an authorization server to another team's imaging server. Agree on trusted issuers, audiences, token validation and patient references. Advertise the imaging service through `associated_endpoints`. Validate the token by introspection or signature and claims checks. Confirm one grant reaches both search and retrieval and that both enforce the same restrictions.

## Can a report lead to the right scan?

Request permission to read `DiagnosticReport` on the clinical server. Take the Study Instance UID from a sample report and search by `patient` and `identifier=urn:dicom:uid|urn:oid:…` on the imaging server. Compare the returned study to the report. If both teams support accession search, try that too and account for multiple matches.

## Can the client read a large study?

Choose a CT or magnetic resonance study with several series. Compare default retrieval with an explicit list of supported lossless transfer syntaxes. Check each part's encoding and any recorded prior lossy compression. Confirm the client can open the released series. If available, try a rendered preview separately.
