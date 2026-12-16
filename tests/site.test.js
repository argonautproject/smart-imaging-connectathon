import { test, expect } from "bun:test";
import { problems } from "../shared.js";
import { guide, site } from "../scripts/llms.js";
import seed from "../participants/smart-reference.json";
test("reference and early participation", () => {
  expect(problems("smart-reference", seed)).toEqual([]);
  for (const role of [
    "observer",
    "other",
    "provider",
    "test-data",
    "archive",
    "client",
    "sandbox",
    "authorization-server",
    "imaging-server",
  ]) {
    const early = {
      name: "A",
      contacts: [{ contact: "A on Slack" }],
      components: [{ name: "Demo", role, status: "not-yet" }],
    };
    expect(problems("demo", early)).toEqual([]);
  }
});
test("ready sandboxes require self-service information", () => {
  for (const field of [
    "devDocsUrl",

    "authModes",
    "instructions",
    "clientRegistration",
    "samplePatients",
  ]) {
    const data = structuredClone(seed);
    delete data.components.find((c) => c.role === "sandbox")[field];
    expect(problems("example", data).length).toBeGreaterThan(0);
  }
});
test("a ready sandbox can supply a public setup page or a fixed clinical base", () => {
  const data = structuredClone(seed);
  delete data.components[0].setupUrl;
  expect(problems("example", data)).toEqual([]);
  delete data.components[0].fhirBaseUrl;
  expect(problems("example", data).length).toBeGreaterThan(0);
});
test("block private sandbox links and reserved IDs", () => {
  const data = structuredClone(seed);
  data.components[0].setupUrl = "https://imaging.argo.run/s/secret/viewer";
  expect(problems("example", data).length).toBeGreaterThan(0);
  expect(problems("schema", seed).length).toBeGreaterThan(0);
});
test("agent guide is self-contained and links to current setup data", () => {
  const text = guide();
  for (const path of [
    "directory.html",
    "participants/index.json",
    "participants/schema.json",
    "register/",
    "share.html",
    "scenarios.html#backend-services",
  ])
    expect(text).toContain(site.href + path);
  for (const term of [
    "client_credentials",
    "authorization_code",
    "ImagingStudy?patient",
    "IAL2",
    "system/introspect",
    "authorization_details",
    "More tests",
    "/s/demo",
    "external-ehr",
    "external-authorization",
    "external-imaging",
    "mode=archive",
    "sample account",
  ])
    expect(text).toContain(term);
  expect(text).not.toMatch(/<!--|Record a run|\]\((?!https?:)/);
});

test("standalone components can be listed without a complete sandbox", () => {
  for (const role of ["imaging-server", "authorization-server"]) {
    const data = structuredClone(seed);
    data.components = [
      {
        name: "Component",
        role,
        status: "up",
        devDocsUrl: "https://example.org/docs",
        authModes: ["patient"],
        instructions: "See docs.",
      },
    ];
    expect(problems("test", data)).toEqual([]);
    data.components[0].role = "sandbox";
    expect(problems("test", data).length).toBeGreaterThan(0);
  }
});
test("only individual servers request a counterpart and only full sandboxes credit providers", () => {
  const data = structuredClone(seed);
  const sandbox = data.components[0];
  sandbox.imagingBy = "Imaging team";
  sandbox.authorizationBy = "Authorization team";
  expect(problems("example", data)).toEqual([]);
  sandbox.counterpart = "reference";
  expect(problems("example", data).length).toBeGreaterThan(0);
  sandbox.role = "imaging-server";
  expect(problems("example", data).length).toBeGreaterThan(0);
  delete sandbox.imagingBy;
  delete sandbox.authorizationBy;
  expect(problems("example", data)).toEqual([]);
});
test("public reference links are distinct from management and log URLs", () => {
  const data = structuredClone(seed);
  for (const [path, allowed] of [
    ["s/demo", true],
    ["s/abcd1234abcd", true],
    ["s/demo/logs", false],
    ["manage#key=secret", false],
    ["s/demo?token=secret", false],
  ]) {
    data.components[0].setupUrl = "https://imaging.argo.run/" + path;
    expect(problems("example", data).length === 0).toBe(allowed);
  }
});
