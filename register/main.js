import {
  referenceLink,
  roles,
  counterpartOptions,
  statuses,
  methods,
  modes,
  escape as e,
  github,
  problems,
} from "../shared.js";
const $ = (id) => document.getElementById(id);
const existing = $("existing"),
  form = $("form"),
  review = $("review");
const options = (obj, value) =>
  Object.entries(obj)
    .map(
      ([k, v]) =>
        `<option value="${k}" ${k === value ? "selected" : ""}>${v}</option>`,
    )
    .join("");
function row(id, html) {
  const box = document.createElement("fieldset");
  box.innerHTML = html + '<button class="remove" type="button">Remove</button>';
  box.querySelector("button.remove").onclick = () => {
    box.remove();
    if (id === "components" && !$(id).children.length) component();
    showDetails();
    review.hidden = true;
  };
  $(id).append(box);
  return box;
}
function contact(c = {}) {
  row(
    "contacts",
    `<div class="grid"><label>GitHub username<input name="github" value="${e(c.github || "")}" placeholder="without @"></label><label>Slack name or email<input name="contact" value="${e(c.contact || "")}"></label></div>`,
  );
}
function showDetails() {
  $("details").hidden = !$("components").querySelector("[name=role]:enabled");
}
const groups = {
  server: [
    "sandbox",
    "imaging-server",
    "authorization-server",
    "ehr",
    "archive",
  ],
  app: ["client"],
  other: ["provider", "test-data", "observer", "other"],
};
const guidance = {
  sandbox: [
    "sandbox.html",
    "Try a first download with the reference client",
    "List imaging and authorization together. Credit the teams that supply each part below.",
  ],
  "imaging-server": [
    "imaging-servers.html",
    "Add authorization to my imaging server",
    "The reference sandbox can issue tokens for your imaging server.",
  ],
  "authorization-server": [
    "authorization-servers.html",
    "Add images to my authorization server",
    "The reference sandbox can supply studies for your test patients.",
  ],
  ehr: [
    "sandbox.html#clinical-ehr",
    "Connect your EHR",
    "Use your own clinical test records with the reference services.",
  ],
  archive: [
    "sandbox.html#dicomweb-archive",
    "Connect your archive",
    "Offer one approved study through the reference gateway. Keep archive credentials private.",
  ],
  client: [
    "clients.html",
    "Connect to a sandbox",
    "You can try the reference sandbox before you publish your listing.",
  ],
};
function component(c = {}) {
  const field = (k, title, type = "text") =>
    `<label>${title}<input name="${k}" type="${type}" value="${e(c[k] || "")}" ${type === "url" ? 'placeholder="https://"' : ""}></label>`;
  const box = row(
    "components",
    `<div class="grid choice">
 <button type="button" data-group="server" aria-pressed="false">A sandbox or part of one<span>Offer a complete test environment or connect your server to another team’s.</span></button>
 <button type="button" data-group="app" aria-pressed="false">An app or service<span>Connect a patient app, clinical viewer or backend service to a sandbox.</span></button>
 </div>
 <button type="button" data-group="other" aria-pressed="false">I’m participating another way</button>
 <div data-entry hidden>
 <label data-picker>What can you provide?<select name="role" disabled></select></label>
 <div data-guide class="guide"></div>
 <label data-partial>What do you need? (optional)<select name="counterpart"></select></label>
 ${field("name", "Listing name")}
 <div data-credits class="grid">${field("imagingBy", "Imaging provided by (optional)")}${field("authorizationBy", "Authorization provided by (optional)")}${field("ehrBy", "Clinical EHR provided by (optional)")}${field("archiveBy", "Archive provided by (optional)")}</div>
 <label data-status>Availability<select name="status">${options(statuses, c.status)}</select></label>
 <div data-tech><b>Supported access</b><div class="checks">${Object.entries(
   modes,
 )
   .map(
     ([k, v]) =>
       `<label><input type="checkbox" name="authModes" value="${k}" ${c.authModes?.includes(k) ? "checked" : ""}> ${v}</label>`,
   )
   .join("")}</div></div>
 <p class="notice"></p>
 <div class="grid">${field("devDocsUrl", "Documentation URL", "url")}${field("setupUrl", "Public setup or launch URL", "url")}</div>
 <div data-server>${field("fhirBaseUrl", "Public clinical FHIR base URL, if fixed", "url")}
 <label>Client registration<select name="clientRegistration"><option value="">Choose a method</option>${options(methods, c.clientRegistration)}</select></label>
 ${field("samplePatients", "How to select a sample patient with studies and what to expect. Additional test cases are optional.")}
 ${field("modalities", "Available modalities (e.g. CT, MR)")}</div>
 <p data-reference hidden><a target="_blank" rel="noreferrer"></a></p>
 <label>How can someone test with you?<textarea name="instructions" rows="3" maxlength="800">${e(c.instructions || "")}</textarea></label></div>`,
  );
  const input = (k) => box.querySelector('[name="' + k + '"]');
  const picker = input("role");
  const entry = box.querySelector("[data-entry]");
  const buttons = box.querySelectorAll("[data-group]");
  function choose(key, selected) {
    const values = groups[key];
    entry.hidden = false;
    picker.disabled = false;
    picker.innerHTML = options(
      Object.fromEntries(values.map((k) => [k, roles[k]])),
      selected,
    );
    box.querySelector("[data-picker]").hidden = values.length === 1;
    box.querySelector(".remove").hidden = false;
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.group === key)),
    );
    input("name").required = true;
    review.hidden = true;
    $("errors").textContent = "";
    showDetails();
    update();
  }
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        if (b.getAttribute("aria-pressed") !== "true") choose(b.dataset.group);
      }),
  );
  let lastRole;

  function update() {
    const role = input("role").value,
      sandbox = role === "sandbox",
      server = sandbox || role.endsWith("-server"),
      tech = server || role === "client",
      partial = role.endsWith("-server") || ["archive", "ehr"].includes(role),
      active = tech || partial || role === "test-data",
      statusInput = input("status");
    if (lastRole !== role) {
      const guide = box.querySelector("[data-guide]");
      const info = guidance[role];
      guide.hidden = !info;

      guide.innerHTML = info
        ? `${info[2]} <a target="_blank" rel="noopener" href="../${info[0]}">${info[1]} ↗</a>${partial ? '<p>You can list this component now. Once you can retrieve images with a token, update this entry to a complete sandbox.</p><button type="button" data-upgrade>Switch to complete sandbox</button>' : ""}`
        : "";
      if (partial) {
        const selection = input("counterpart");
        selection.innerHTML =
          '<option value="">Choose if applicable</option>' +
          options(
            counterpartOptions(role),
            role === c.role ? c.counterpart : undefined,
          );
      }
      if (partial)
        guide.querySelector("[data-upgrade]").onclick = () => {
          if (input("counterpart").value === "reference") {
            const credits =
              role === "imaging-server"
                ? ["authorizationBy"]
                : role === "authorization-server"
                  ? ["imagingBy"]
                  : ["imagingBy", "authorizationBy"];
            for (const key of credits)
              if (!input(key).value)
                input(key).value = "SMART Imaging reference team";
          }
          picker.value = "sandbox";
          picker.dispatchEvent(new Event("input", { bubbles: true }));
          update();
        };
      if (lastRole) statusInput.value = "not-yet";
      lastRole = role;
    }
    const ready = active && statusInput.value === "up";
    for (const [group, show] of Object.entries({
      credits: sandbox,
      partial,
      server,
      tech,
      status: active,
    })) {
      const section = box.querySelector("[data-" + group + "]");
      section.hidden = !show;
      section
        .querySelectorAll("input,select")
        .forEach((el) => (el.disabled = !show));
    }
    const reference = box.querySelector("[data-reference]");
    const link = reference.querySelector("a");
    const href = referenceLink(
      role,
      input("name").value.trim(),
      input("fhirBaseUrl").value.trim(),
      Array.from(
        box.querySelectorAll("[name=authModes]:checked"),
        (el) => el.value,
      ),
    );
    reference.hidden = !href;
    if (href) {
      link.href = href;
      link.textContent =
        (sandbox
          ? "Test with the reference client"
          : role === "client"
            ? "Register your app in the reference sandbox"
            : "Configure your service in the reference sandbox") + " ↗";
    } else link.removeAttribute("href");
    const auth = input("authModes");
    auth.setCustomValidity(
      ready && tech && !box.querySelector("[name=authModes]:checked")
        ? "Choose at least one supported access path."
        : "",
    );
    input("setupUrl").setCustomValidity(
      ready &&
        sandbox &&
        !input("setupUrl").value &&
        !input("fhirBaseUrl").value
        ? "Enter a public setup URL or the clinical FHIR base URL."
        : "",
    );
    for (const k of [
      "devDocsUrl",
      "instructions",
      "clientRegistration",
      "samplePatients",
    ])
      input(k).required =
        ready &&
        (k === "instructions" || (tech && k === "devDocsUrl") || sandbox);
    const hint = sandbox
      ? "List supported access, docs, a public setup page or FHIR base, client registration, sample patient guidance and steps to connect. For user access, offer one-click sample sign-in or explain how to obtain test credentials privately."
      : server
        ? "Explain how to connect your server. It will appear under Individual components until you list a complete sandbox."
        : tech
          ? "List supported access, docs and setup steps. Include redirect URLs or public key instructions."
          : active
            ? "Describe what you offer and how to arrange a test."
            : "Tell others how you would like to participate.";
    box.querySelector(".notice").textContent =
      (active && !ready ? "When ready to test, complete these details. " : "") +
      hint;
  }
  box.onchange = update;
  box.oninput = () => {
    if (!picker.disabled) update();
  };
  const group = Object.keys(groups).find((k) => groups[k].includes(c.role));
  if (group) choose(group, c.role);
  else showDetails();
  box.querySelector(".remove").hidden =
    !group && $("components").children.length === 1;
}
const registry = JSON.parse($("registry").textContent);
for (const [id, p] of Object.entries(registry))
  existing.add(new Option(p.name, id));
function reset() {
  review.hidden = true;
  const id = existing.value,
    p = registry[id];
  $("slug").value = id;
  $("slug").readOnly = !!id;
  $("org").value = p?.name || "";
  $("contacts").replaceChildren();
  $("components").replaceChildren();
  (p?.contacts || [{}]).forEach(contact);
  (
    p?.components || [
      { role: new URLSearchParams(location.search).get("role") },
    ]
  ).forEach(component);
}
existing.onchange = reset;
reset();
$("org").oninput = () => {
  if (!existing.value)
    $("slug").value = $("org")
      .value.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60);
};
$("addContact").onclick = () => {
  contact();
  review.hidden = true;
};
$("addComponent").onclick = () => {
  component();
  $("components").lastElementChild.scrollIntoView({ block: "center" });
  review.hidden = true;
};
form.oninput = () => {
  review.hidden = true;
  $("errors").textContent = "";
};
function values(id) {
  return [...$(id).children].map((box) => {
    const obj = {};
    if (id === "components" && box.querySelector("[name=role]").disabled)
      return obj;
    for (const el of box.querySelectorAll("[name]:enabled")) {
      if (el.type === "checkbox") {
        if (el.checked) (obj.authModes ??= []).push(el.value);
      } else if (el.value.trim()) obj[el.name] = el.value.trim();
    }
    return obj;
  });
}
form.onsubmit = (ev) => {
  ev.preventDefault();
  const id = $("slug").value,
    data = {
      name: $("org").value.trim(),
      contacts: values("contacts"),
      components: values("components"),
    };
  const errors = data.components.some((c) => !c.role)
    ? ["Choose what you’re bringing or remove the unused listing."]
    : problems(id, data);
  if (!existing.value && Object.hasOwn(registry, id))
    errors.push("That file exists. Select it above to edit it.");
  $("errors").textContent = errors.join(" • ");
  if (errors.length) {
    review.hidden = true;
    return;
  }
  const json = JSON.stringify(data, null, 2) + "\n",
    path = "participants/" + id + ".json";
  $("output").textContent = json;
  const url =
    github +
    "/new/main?" +
    new URLSearchParams({
      filename: path,
      value: json,
      message: "List " + data.name,
    });
  const edit = !!existing.value,
    copy = edit || url.length > 7500;
  $("submit").href = edit
    ? github + "/edit/main/" + path
    : copy
      ? github + "/new/main?filename=" + path
      : url;
  $("next").textContent =
    (copy
      ? "Copy the JSON, then paste it into GitHub’s editor, replacing the file contents. "
      : "GitHub will open with your file filled in. ") +
    "Sign in, fork if prompted, propose the change and open a pull request. Your listing appears after it merges.";
  $("copy").textContent = "Copy JSON";
  review.hidden = false;
  review.focus();
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("copy").textContent = "Copied";
  } catch {
    $("copy").textContent = "Select and copy the text below";
  }
};
