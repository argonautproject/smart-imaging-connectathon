import Ajv from "ajv/dist/2020.js";
import formats from "ajv-formats";
import schema from "./participants/schema.json";
export const repo = "argonautproject/smart-imaging-connectathon";
export const github = "https://github.com/" + repo;
export const roles = {
  sandbox: "Complete sandbox (imaging + authorization)",
  client: "App or backend service",
  "imaging-server": "Imaging server only",
  "authorization-server": "Authorization server only",
  provider: "Provider",
  ehr: "Clinical EHR only",
  archive: "DICOMweb archive only",
  "test-data": "Test data",
  observer: "Observer",
  other: "Other",
};
export const modes = {
  patient: "User authorization · Patient",
  system: "Backend Services",
  user: "User authorization · Clinician (optional)",
};
export const statuses = {
  "not-yet": "Getting ready",
  up: "Ready to test",
  broken: "Temporarily unavailable",
};
export const methods = {
  open: "Open access",
  dynamic: "Dynamic registration",
  "static-shared": "Shared test client ID",
  "request-credentials": "Request access",
};
export const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const validate = formats(
  new Ajv({ strictRequired: false, allErrors: true }),
).compile(schema);
export function problems(id, data) {
  if (!/^[a-z0-9][a-z0-9-]{0,59}$/.test(id) || ["schema", "index"].includes(id))
    return ["Choose a file ID with lowercase letters, digits and hyphens."];
  if (!validate(data))
    return [
      ...new Set(
        validate.errors
          .filter((e) => e.keyword !== "if")
          .map(
            (e) =>
              e.instancePath +
              " " +
              (e.keyword === "anyOf"
                ? "needs a public FHIR base or setup URL"
                : e.message),
          ),
      ),
    ];
  const errors = [];
  const names = new Set();
  for (const c of data.components) {
    const key = c.name.trim().toLowerCase();
    if (names.has(key)) errors.push("Give each entry a distinct name.");
    names.add(key);
    for (const k of ["devDocsUrl", "fhirBaseUrl", "setupUrl"])
      if (c[k]) {
        try {
          const u = new URL(c[k]);
          if (u.username || u.password || u.protocol !== "https:")
            throw Error();
        } catch {
          errors.push("Use a public HTTPS URL without credentials.");
        }
      }
  }
  if (
    /imaging\.argo\.run\/(?:manage|api\/|s\/(?!demo\b|[a-z0-9_-]{12}\b)|s\/[^/\s"]+\/(?:logs?|manage|wado|diagnostics))|[?#&](access_token|client_secret|sandbox|key|admin|secret|operator|token)=|BEGIN [^"]*PRIVATE KEY|Bearer\s+[\w.-]{12}/i.test(
      JSON.stringify(data),
    )
  )
    errors.push("Remove private sandbox links and credentials.");
  return errors;
}

export function counterpartOptions(role) {
  if (role === "archive" || role === "ehr") {
    const part =
      role === "archive"
        ? "an imaging gateway and authorization"
        : "imaging and authorization";
    return {
      needed: "Looking for " + part,
      reference: "Connecting to the reference services",
      arranged: "Already working with a sandbox team",
    };
  }
  const part =
    role === "imaging-server" ? "authorization server" : "imaging server";
  return {
    needed: `Looking for an ${part}`,
    reference: `Connecting to the reference ${part}`,
    arranged: `Already working with an ${part} team`,
  };
}

export function referenceLink(role, name, base, access) {
  const service = {
    "imaging-server": "external-imaging",
    "authorization-server": "external-authorization",
    ehr: "external-ehr",
    archive: "archive",
  }[role];
  if (!service && role !== "client" && role !== "sandbox") return;
  const url = new URL(
    service ? "/setup" : role === "client" ? "/s/demo" : "/client",
    "https://imaging.argo.run",
  );
  if (service) url.searchParams.set("services", service);
  if (role === "sandbox") {
    if (!base) url.searchParams.set("choose", "1");
    else {
      if (!URL.canParse(base)) return;
      const u = new URL(base);
      if (
        u.protocol !== "https:" ||
        u.username ||
        u.password ||
        u.search ||
        u.hash ||
        u.pathname === "/manage"
      )
        return;
      url.searchParams.set("iss", u.href);
    }
  } else if (name) url.searchParams.set("name", name);
  if (!service && access.length === 1 && access[0] === "system")
    url.searchParams.set("mode", "backend");
  return url.href;
}
