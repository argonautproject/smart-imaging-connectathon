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
test("ready servers require self-service information", () => {
  for (const field of [
    "devDocsUrl",
    "setupUrl",
    "authModes",
    "instructions",
    "clientRegistration",
    "samplePatients",
  ]) {
    const data = structuredClone(seed);
    delete data.components[1][field];
    expect(problems("example", data).length).toBeGreaterThan(0);
  }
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
    "sample account",
  ])
    expect(text).toContain(term);
  expect(text).not.toMatch(/<!--|Record a run|\]\((?!https?:)/);
});
