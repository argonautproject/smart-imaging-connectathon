# Register for the event

[Open the registration form](https://argonautproject.github.io/smart-imaging-connectathon/register/). Choose a new entry or load an existing one. Add a public contact and a name for each product or activity. Choose **Getting ready** if you are still building. Review your JSON, continue to GitHub and open the pull request. For updates, copy the JSON and replace the file contents in the editor.

Without GitHub, post the public JSON in [#diagnostic-imaging on CMS Slack](https://app.slack.com/client/E09AR4N78GN/C0BMXSHU8RY) for a maintainer. Never submit patient records, private sandbox addresses, access tokens, private keys or passwords.

## Editing by hand

Use one `participants/<file-id>.json` file per team or individual. See the [reference entry](participants/smart-reference.json) and [schema](participants/schema.json). Keep the file ID lowercase with digits and hyphens. Use a distinct name for each entry. Run `bun run check` before opening your pull request.

- For software, list availability. Ready clients and servers need supported access paths, public documentation and setup steps. Servers also need a clinical FHIR base or sandbox setup URL, a registration method and sample patient guidance.
- Include a GitHub username without @ or a public contact. A validated single-file addition can merge automatically when the author lists their GitHub username. For updates the author must already be listed on main. Other changes wait for maintainer review.

## Reporting a test

Use [Record run in the matrix](https://argonautproject.github.io/smart-imaging-connectathon/results.html) for prefilled identifiers. For the issue form, enter each identifier as `file-id / Product name`. Keep the headings and choose Pass, Fail or Blocked. Close a report to withdraw it.
