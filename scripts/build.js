import { readFileSync as read, readdirSync, mkdirSync, rmSync } from "node:fs";
import { marked } from "marked";
import { load } from "cheerio";
import {
  github,
  escape as e,
  roles,
  modes,
  methods,
  statuses,
  problems,
} from "../shared.js";
import { matrix, fetchReports } from "./results.js";
import nav from "../nav.json";
const check = process.argv.includes("--check");
const file = (p) => read(p, "utf8");
const registry = {},
  list = [];
for (const f of readdirSync("participants").sort()) {
  if (f === "schema.json") continue;
  if (!f.endsWith(".json")) throw Error(f);
  const id = f.slice(0, -5),
    data = JSON.parse(file("participants/" + f));
  const errors = problems(id, data);
  if (errors.length) throw Error(f + ": " + errors.join(", "));
  registry[id] = data;
  data.components.forEach((c, i) =>
    list.push({
      ...c,
      org: data.name,
      id: id + " / " + c.name,
      anchor: id + "-" + i,
      contacts: data.contacts,
    }),
  );
}
const rolePages = {
  clients: [
    "Apps and other clients",
    "Connect a patient app, clinical viewer or backend service.",
  ],
  "imaging-servers": [
    "Imaging servers and archives",
    "Make studies searchable and serve the images.",
  ],
  "authorization-servers": [
    "Authorization servers and EHRs",
    "Register clients and issue access tokens.",
  ],
  providers: [
    "Health systems and providers",
    "Bring a care workflow or test data.",
  ],
  observers: ["Observers", "Follow a test and share what you notice."],
};
const cards = Object.entries(rolePages)
  .map(
    ([slug, [title, desc]]) =>
      `<a class="card" href="${slug}.html"><b>${title} <span>→</span></b>${desc}</a>`,
  )
  .join("");
const paths = `<div class="grid paths"><a class="card" href="scenarios.html#user-authorization"><small>01 &nbsp; / &nbsp; Authorization code</small><b>User authorization <span>→</span></b>A patient signs in and lets an app retrieve their images. Teams can also try a clinician launch.</a><a class="card" href="scenarios.html#backend-services"><small>02 &nbsp; / &nbsp; Client credentials</small><b>Backend Services <span>→</span></b>A service retrieves images with prior approval from the source organization. No user signs in.</a></div>`;
const hero = `<section class="hero"><div><small><i></i> Thursday, January 21, 2027 <span class="sep"> &nbsp; · &nbsp; </span><span>10 am – 2 pm ET</span></small><h1>SMART Imaging Access<br><em>Virtual Connectathon</em></h1><p>Connect your software with other teams’ systems to find and retrieve medical images online.</p><div class="actions"><a class="btn primary" href="register/">Register <span>→</span></a><a class="btn" href="directory.html">Participant directory</a></div></div><img src="scan.svg" alt=""></section>`;
const contacts = (p) =>
  p.contacts
    .map((c) =>
      [
        c.github
          ? `<a href="https://github.com/${c.github}">@${c.github}</a>`
          : "",
        e(c.contact || ""),
      ]
        .filter(Boolean)
        .join(" · "),
    )
    .join(", ");
function listing(c) {
  const lines = [
    ["Access", c.authModes?.map((m) => modes[m]).join(", ")],
    ["Registration", methods[c.clientRegistration]],
    ["Test patients", c.samplePatients],
    ["Modalities", c.modalities],
    ["FHIR base", c.fhirBaseUrl],
  ];
  return `<section class="listing" id="${c.anchor}"><small>${roles[c.role]} ${c.status ? " · " + statuses[c.status] : ""}</small><h2>${e(c.name)}</h2>${e(c.org)} · ${contacts(c)}
 <p>${e(c.instructions || "")}</p>
 ${lines
   .filter(([, v]) => v)
   .map(([k, v]) => `<div><b>${k}</b> &nbsp; ${e(v)}</div>`)
   .join("")}
 <div class="actions">${[
   ["Developer docs", c.devDocsUrl],
   ["Get started", c.setupUrl],
 ]
   .filter(([, v]) => v)
   .map(([k, v]) => `<a href="${e(v)}">${k} ↗</a>`)
   .join("")}</div></section>`;
}
const pages = {};
for (const slug of [
  "index",
  "scenarios",
  "advanced",
  ...Object.keys(rolePages),
]) {
  const home = slug === "index";
  const md = file(slug + ".md");
  pages[slug + ".html"] =
    (home ? hero : "") +
    marked
      .parse(md)
      .replace(
        "<!-- paths -->",
        (home ? "<p>Choose one core path or test both. Try your software with as many compatible implementations as you can.</p>" : "") + paths,
      )
      .replace("<!-- roles -->", '<div class="roles">' + cards + "</div>");
}
pages["directory.html"] =
  `<h1>Participant directory</h1><p>Use the setup instructions below to test with each implementation that supports your access path. Teams report their own availability. <a href="register/">Add or update your listing</a>.</p>${list.map(listing).join("") || "<p>Registration is open.</p>"}`;
pages["results.html"] =
  `<h1>Testing matrix</h1><p>Each row shows a client and imaging server that support the same access path. Record a separate run for each combination you try. <a href="directory.html">Find contacts and setup instructions</a>.</p>${matrix(list, check ? [] : await fetchReports())}<h2>Record a run</h2><p>Choose a row and fill out the GitHub issue. Keep the headings, name the authorization server and enter Pass, Fail or Blocked. Describe what you tested and leave out credentials, private URLs and patient information.</p><p>The newest open report per row appears here after the site rebuilds. Close an issue to withdraw it. <a href="${github}/issues">Browse all reports</a>.</p>`;
pages["share.html"] =
  `<h1>Share your experience</h1><p>For a test outcome, <a href="results.html">record a run</a>. For feedback about setup, the guide or a clinical workflow, describe what you tried, what you expected and where you needed help.</p><p>Reports are public. Remove patient details, credentials, private links and raw logs.</p><a class="btn primary" href="${github}/issues/new?title=Feedback%3A%20">Write feedback on GitHub ↗</a><p>You can also post to <a href="https://app.slack.com/client/E09AR4N78GN/C0BMXSHU8RY">#diagnostic-imaging on Slack</a>.</p><h2>Optional writing prompt</h2><p>Copy this <a href="prompts/debrief.md">prompt</a> into an assistant to draft your report.</p><blockquote>${e(file("prompts/debrief.md"))}</blockquote>`;
pages["register/index.html"] =
  `<script type="application/json" id="registry">${JSON.stringify(registry).replaceAll("<", "\\u003c")}</script>` +
  file("register/index.html");
const assets = [
  "site.css",
  "scan.svg",
  "prompts/debrief.md",
  "participants/schema.json",
];
const build = await Bun.build({
  entrypoints: ["register/main.js"],
  target: "browser",
  minify: true,
});
if (!build.success) throw Error(build.logs.join("\n"));
const outputs = {
  "register/app.js": await build.outputs[0].text(),
  "participants/index.json": JSON.stringify(registry),
};
for (const a of assets) outputs[a] = file(a);
for (const [path, body] of Object.entries(pages)) {
  const root = path.startsWith("register/") ? "../" : "";
  const links = Object.entries(nav)
    .map(
      ([href, title]) =>
        `<a ${href.replace(/\/$/, "/index.html").replace("./", "") === path ? 'aria-current="page"' : ""} href="${root + href}">${title}</a>`,
    )
    .join("");
  const $ = load(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="${root}site.css"><title></title></head><body><header><div class="wrap"><a class="brand" href="${root}./"><i></i>SMART Imaging Access</a><nav>${links}</nav></div></header><main class="wrap ${path === "index.html" ? "home" : ""}">${body}</main><footer class="wrap"><a href="${root}./">SMART Imaging Access Virtual Connectathon</a><a href="${root}share.html">Share feedback</a><a href="${github}">GitHub ↗</a></footer></body></html>`,
  );
  $("title").text(
    path === "index.html"
      ? "SMART Imaging Access Virtual Connectathon"
      : $("h1").text() + " · SMART Imaging Access",
  );
  $("h2,h3").each((_, h) =>
    $(h).attr(
      "id",
      $(h)
        .text()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
    ),
  );
  outputs[path] = $.html();
}
for (const path in pages) {
  const $ = load(outputs[path]);
  $("a[href],img,link,script[src]").each((_, el) => {
    const href = $(el).attr("href") ?? $(el).attr("src");
    const url = new URL(href, "https://test.invalid/project/" + path);
    if (url.origin !== "https://test.invalid") return;
    const target =
      url.pathname.replace(/^\/project\//, "").replace(/\/$/, "/index.html") ||
      "index.html";
    if (
      !(target in outputs) ||
      (url.hash && !load(outputs[target])(url.hash).length)
    )
      throw Error(path + " broken link " + href);
  });
}
if (!check) {
  rmSync("_site", { recursive: true, force: true });
  mkdirSync("_site");
  for (const [path, data] of Object.entries(outputs))
    await Bun.write("_site/" + path, data);
}
console.log(
  Object.keys(pages).length +
    " pages, " +
    list.length +
    " entries, internal links checked",
);
