import { readFileSync as read, readdirSync, mkdirSync, rmSync } from "node:fs";
import { marked } from "marked";
import { load } from "cheerio";
import {
  escape as e,
  github,
  counterpartOptions,
  referenceLink,
  roles,
  modes,
  methods,
  statuses,
  problems,
} from "../shared.js";
import { guide, site } from "./llms.js";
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
      anchor: id + "-" + i,
      contacts: data.contacts,
    }),
  );
}
const paths = `<div class="grid paths"><a class="card" href="scenarios.html#user-authorization"><small>01 &nbsp; / &nbsp; Authorization code</small><b>User authorization <span>→</span></b>A patient uses an app to get a copy of their scan. Teams can also try a clinician launch.</a><a class="card" href="scenarios.html#backend-services"><small>02 &nbsp; / &nbsp; Client credentials</small><b>Backend Services <span>→</span></b>A service retrieves images with prior approval from the source organization. No user signs in.</a></div>`;
const hero = `<section class="hero"><div><small><i></i> Thursday, January 21, 2027 <span class="sep"> &nbsp; · &nbsp; </span><span>10 am – 2 pm ET</span></small><h1>SMART Imaging Access<br><em>Virtual Connectathon</em></h1><p>Test your app against other teams’ imaging servers, or make your server available for others to try.</p><div class="actions"><a class="btn primary" href="directory.html">Where to test <span>→</span></a><a class="btn" href="register/">List your team</a></div></div><img src="scan.svg" alt=""></section>`;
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
  const sandbox = c.role === "sandbox";
  const client = c.role === "client";
  const byline = [
    ((!sandbox && !client) || c.status !== "up") && roles[c.role],
    c.org !== c.name && e(c.org),
    contacts(c),
  ]
    .filter(Boolean)
    .join(" · ");

  const lines = [
    ["Coordination", counterpartOptions(c.role)[c.counterpart]],
    ["Clinical EHR provided by", c.ehrBy],
    ["Archive provided by", c.archiveBy],
    ["Imaging provided by", c.imagingBy],
    ["Authorization provided by", c.authorizationBy],
    ["Access", c.authModes?.map((m) => modes[m]).join(", ")],
    ["Client registration", methods[c.clientRegistration]],
    ["Test patients", c.samplePatients],
    ["Modalities", c.modalities],
    ["FHIR base", c.fhirBaseUrl],
  ];
  return `<section class="listing" id="${c.anchor}"><div class="component"><h3>${e(c.name)}</h3>${c.status ? `<span class="badge ${c.status}">${statuses[c.status]}</span>` : ""}</div>
 <div class="byline">${byline}</div>
 <p>${e(c.instructions || "")}</p>
 ${lines
   .filter(([, v]) => v)
   .map(([k, v]) => `<div><b>${k}</b> &nbsp; ${e(v)}</div>`)
   .join("")}
 <div class="actions">${[
   [
     sandbox ? "Set up your app" : client ? "Open client" : "Get started",
     (sandbox || client) && c.status === "up" ? c.setupUrl : null,
   ],
   [
     "Test with reference client",
     sandbox && c.status === "up" && c.fhirBaseUrl
       ? referenceLink(c.role, c.name, c.fhirBaseUrl, c.authModes ?? [])
       : null,
   ],
   ["Developer docs", c.devDocsUrl],
 ]
   .filter(([, v]) => v)
   .map(
     ([k, v]) =>
       `<a ${k !== "Developer docs" && k !== "Test with reference client" ? 'class="btn primary"' : ""} href="${e(v)}">${k} ↗</a>`,
   )
   .join("")}</div></section>`;
}
const pages = {};
for (const slug of [
  "index",
  "scenarios",
  "advanced",
  "sandbox",
  "clients",
  "imaging-servers",
  "authorization-servers",
  "providers",
  "observers",
  "directory",
  "share",
]) {
  const home = slug === "index";
  const md = file(slug + ".md");
  pages[slug + ".html"] =
    (home ? hero : "") + marked.parse(md).replace("<!-- paths -->", paths);
}
function section(title, entries, empty = "", intro = "") {
  if (!entries.length && !empty) return;
  pages["directory.html"] +=
    `<h2>${title}</h2>${intro}${entries.map(listing).join("") || `<p>${empty}</p>`}`;
}
section(
  "Sandboxes",
  list.filter((c) => c.role === "sandbox" && c.status === "up"),
  "No sandboxes are ready yet.",
);
section(
  "Apps and services",
  list.filter((c) => c.role === "client" && c.status === "up"),
  "No clients are ready yet.",
);
section(
  "Getting ready or temporarily unavailable",
  list.filter(
    (c) => ["sandbox", "client"].includes(c.role) && c.status !== "up",
  ),
);
section(
  "Individual components",
  list.filter((c) =>
    ["imaging-server", "authorization-server", "ehr", "archive"].includes(
      c.role,
    ),
  ),
  "",
  '<p>These teams supply one part of a sandbox. <a href="sandbox.html">See how to connect the parts</a>.</p>',
);
section(
  "Other participants",
  list.filter((c) =>
    ["provider", "test-data", "other", "observer"].includes(c.role),
  ),
);
pages["directory.html"] +=
  '<p><a href="register/">Add or update your listing</a></p>';
pages["results.html"] =
  '<h1>Share feedback</h1><a href="share.html">Continue to feedback</a>';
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
  "llms.txt": guide(),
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
  if (path === "results.html")
    $("head").append('<meta http-equiv="refresh" content="0; url=share.html">');
  if (path === "directory.html") $(".listing h3").attr("data-component", "");
  $("title").text(
    path === "index.html"
      ? "SMART Imaging Access Virtual Connectathon"
      : $("h1").text() + " · SMART Imaging Access",
  );
  $("h2,h3:not([data-component])").each((_, h) =>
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
for (const [, href] of outputs["llms.txt"].matchAll(/\]\(([^)\s]+)\)/g)) {
  if (!href.startsWith(site.href)) continue;
  const url = new URL(href);
  const target =
    url.pathname.slice(site.pathname.length).replace(/\/$/, "/index.html") ||
    "index.html";
  if (
    !(target in outputs) ||
    (url.hash && !load(outputs[target])(url.hash).length)
  )
    throw Error("llms.txt broken link " + href);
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
