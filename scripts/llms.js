import { readFileSync } from "node:fs";
export const site = new URL(
  process.env.SITE_URL ||
    "https://argonautproject.github.io/smart-imaging-connectathon/",
);
export function guide() {
  const read = (slug) => readFileSync(slug + ".md", "utf8").trim();
  const sections = [
    "index",
    "directory",
    "sandbox",
    "clients",
    "imaging-servers",
    "authorization-servers",
    "scenarios",
    "advanced",
    "share",
  ];
  const body = sections.map((slug) => {
    const page = slug === "index" ? "./" : slug + ".html";
    const source = read(slug)
      .replace(
        "<!-- paths -->",
        slug === "index"
          ? "[User authorization](scenarios.html#user-authorization) or [Backend Services](scenarios.html#backend-services)."
          : "",
      )
      .replace(/\n{3,}/g, "\n\n");
    const md = slug === "index" ? "# Event overview\n\n" + source : source;
    return md.replace(/^#/gm, "##").replace(/^## (.+)$/m, `## [$1](${page})`);
  });
  return (
    [read("llms"), ...body]
      .join("\n\n")
      .replace(
        /\]\(([^)\s]+)\)/g,
        (_, href) => "](" + new URL(href, site).href + ")",
      ) + "\n"
  );
}
