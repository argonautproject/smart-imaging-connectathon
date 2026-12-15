# List your team

[Open the listing form](https://argonautproject.github.io/smart-imaging-connectathon/register/). Choose a new entry or load an existing one. Add a public contact and a name for each product or activity. Choose **Getting ready** if you are still building. Review your JSON, continue to GitHub and open the pull request. For updates, copy the JSON and replace the file contents in the editor.

Without GitHub, post the public JSON in [#diagnostic-imaging on CMS Slack](https://app.slack.com/client/E09AR4N78GN/C0BMXSHU8RY) for a maintainer. Never submit patient records, private sandbox addresses, access tokens, private keys or passwords.

## Moving from one server to a sandbox

If you have just one part, you can say which other service you need. To supply the other part, configure the [reference sandbox](https://imaging.argo.run/) or work with another team. When you have tested both parts together, edit the existing listing and switch to **Complete sandbox**. Add the public setup details and credit each team in `imagingBy` and `authorizationBy`. See the [sandbox guide](https://argonautproject.github.io/smart-imaging-connectathon/sandbox.html).

## Editing by hand

Use one `participants/<file-id>.json` file per team or individual. See the [reference entry](participants/smart-reference.json) and [schema](participants/schema.json). Keep the file ID lowercase with digits and hyphens. Use a distinct name for each entry. Run `bun run check` before opening your pull request.

- For software, list availability. Ready clients and servers need supported access paths, public documentation and setup steps. Use one `sandbox` entry for imaging and authorization together. It needs a clinical FHIR base or setup URL, a registration method and sample patient guidance. Use `imaging-server` or `authorization-server` only when offering a component separately.
- Include a GitHub username without @ or a public contact. A validated single-file addition can merge automatically when the author lists their GitHub username. For updates the author must already be listed on main. Other changes wait for maintainer review.

## Feedback

[Share a short note](https://argonautproject.github.io/smart-imaging-connectathon/share.html) if you learned something useful or have a question. There is no required write-up.
