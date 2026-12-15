import {
  roles,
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
function component(c = {}) {
  const field = (k, title, type = "text") =>
    `<label>${title}<input name="${k}" type="${type}" value="${e(c[k] || "")}" ${type === "url" ? 'placeholder="https://"' : ""}></label>`;
  const box = row(
    "components",
    `<div class="grid"><label>Role<select name="role">${options(roles, c.role)}</select></label>${field("name", "Product, team or activity name")}</div>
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
 ${field("samplePatients", "How to select a sample patient and what to expect")}
 ${field("modalities", "Available modalities (e.g. CT, MR)")}</div>
 <label>How can someone test with you?<textarea name="instructions" rows="3" maxlength="800">${e(c.instructions || "")}</textarea></label>`,
  );
  const input = (k) => box.querySelector('[name="' + k + '"]');
  input("name").required = true;
  function update() {
    const role = input("role").value,
      server = role.endsWith("-server"),
      tech = server || role === "client",
      active = tech || ["archive", "test-data"].includes(role),
      ready = active && input("status").value === "up";
    for (const [group, show] of Object.entries({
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
    for (const k of [
      "devDocsUrl",
      "instructions",
      "clientRegistration",
      "samplePatients",
    ])
      input(k).required =
        ready &&
        (k === "instructions" || (tech && k === "devDocsUrl") || server);
    const hint = server
      ? "List supported access, docs, a public setup page or FHIR base, client registration, sample patient guidance and steps to connect. For user access, offer one-click sample sign-in or explain how to obtain test credentials privately."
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
  update();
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
  review.hidden = true;
};
form.oninput = () => {
  review.hidden = true;
  $("errors").textContent = "";
};
function values(id) {
  return [...$(id).children].map((box) => {
    const obj = {};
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
  const errors = problems(id, data);
  if (!existing.value && Object.hasOwn(registry, id))
    errors.push("That file exists. Select it above to edit it.");
  $("errors").textContent = errors.join(" • ");
  if (errors.length) return;
  const json = JSON.stringify(data, null, 2) + "\n",
    path = "participants/" + id + ".json";
  $("output").textContent = json;
  const url =
    github +
    "/new/main?" +
    new URLSearchParams({
      filename: path,
      value: json,
      message: "Register " + data.name,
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
