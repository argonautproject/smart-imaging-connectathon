import { github, repo, modes, escape as e } from "../shared.js";
export async function fetchReports() {
  if (!process.env.GITHUB_TOKEN) return [];
  const issues = [];
  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/repos/${repo}/issues?state=open&per_page=100&page=${page}`,
      { headers: { authorization: "Bearer " + process.env.GITHUB_TOKEN } },
    );
    if (!response.ok) throw Error("Issues API " + response.status);
    const batch = await response.json();
    issues.push(...batch.filter((i) => !i.pull_request));
    if (batch.length < 100) return issues;
  }
}
export function matrix(list, issues) {
  const rows = [];
  for (const c of list.filter((x) => x.role === "client"))
    for (const s of list.filter((x) => x.role === "imaging-server"))
      for (const mode of c.authModes || []) {
        if (!s.authModes?.includes(mode)) continue;
        const fields = {
          Client: c.id,
          "Imaging server": s.id,
          Scenario: modes[mode],
        };
        const match = issues.find((i) => {
          const body = (i.body || "").replaceAll("\r", "");
          if (!body.startsWith("### Client\n")) return false;
          const parsed = Object.fromEntries(
            [...body.matchAll(/^### (.+)\n+([^\n]+)/gm)].map((m) => m.slice(1)),
          );
          return (
            Object.entries(fields).every(([k, v]) => parsed[k] === v) &&
            ["Pass", "Fail", "Blocked"].includes(parsed.Outcome)
          );
        });
        const body = Object.entries({
          ...fields,
          "Authorization server": "Name the issuer or integrated server",
          Outcome: "Replace with Pass, Fail or Blocked",
          Notes: "Describe the checks you ran. Remove all private details.",
        })
          .map(([k, v]) => "### " + k + "\n\n" + v)
          .join("\n\n");
        const url =
          github +
          "/issues/new?" +
          new URLSearchParams({
            title: "[Run] " + c.name + " × " + s.name + " · " + modes[mode],
            body,
          });
        const result = match
          ? match.body
              .replaceAll("\r", "")
              .match(/^### Outcome\n+(Pass|Fail|Blocked)$/m)?.[1]
          : null;
        const link = (x) =>
          `<a href="directory.html#${x.anchor}">${e(x.name)}</a>`;
        rows.push(
          `<tr><td>${link(c)}</td><td>${link(s)}</td><td>${modes[mode]}</td><td>${result ? `<a href="${github}/issues/${Number(match.number)}">${result} #${Number(match.number)}</a>` : c.status === "up" && s.status === "up" ? "Untested" : "Awaiting setup"}</td><td><a href="${e(url)}">Record run ↗</a></td></tr>`,
        );
      }
  return rows.length
    ? `<div class="scroll"><table><thead><tr><th>Client</th><th>Imaging server</th><th>Scenario</th><th>Latest result</th><th>Report</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`
    : "<p>No clients and imaging servers have listed a common access path yet.</p>";
}
