import { test, expect } from "bun:test";
import { problems, modes } from "../shared.js";
import { matrix } from "../scripts/results.js";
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
test("matrix includes untested pairs and reads reports by path", () => {
  const list = seed.components.map((c) => ({
    ...c,
    id: c.name,
    anchor: "demo",
  }));
  const html = matrix(list, []);
  expect(html.match(/Untested/g)).toHaveLength(2);
  const body =
    "### Client\n\nReference viewer\n\n### Imaging server\n\nReference imaging server\n\n### Scenario\n\n" +
    modes.system +
    "\n\n### Outcome\n\nPass";
  const result = matrix(list, [
    { number: 3, body: body.replaceAll("\n", "\r\n") },
    { number: 2, body: body.replace("Pass", "Fail") },
  ]);
  expect(result).toContain("Pass #3");
  expect(result).not.toContain("Fail #2");
  expect(result.match(/Untested/g)).toHaveLength(1);
});
