import puppeteer from "puppeteer-core";
import { strict as assert } from "node:assert";
import { readdirSync } from "node:fs";
import { problems } from "../shared.js";
const prefix = "/smart-imaging-connectathon/";
const server = Bun.serve({
  port: 0,
  hostname: "127.0.0.1",
  fetch(req) {
    const path = new URL(req.url).pathname;
    if (!path.startsWith(prefix))
      return new Response("Missing", { status: 404 });
    return new Response(
      Bun.file(
        "_site/" + path.slice(prefix.length).replace(/\/$/, "/index.html"),
      ),
    );
  },
});
const base = process.env.SITE || server.url.origin + prefix;
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  for (const width of [1366, 390])
    for (const scheme of ["light", "dark"]) {
      await page.setViewport({ width, height: 940 });
      await page.emulateMediaFeatures([
        { name: "prefers-color-scheme", value: scheme },
      ]);
      for (const path of readdirSync("_site", { recursive: true }).filter((p) =>
        p.endsWith(".html"),
      )) {
        const res = await page.goto(base + path);
        assert.equal(res.status(), 200, path);
        if (path === "results.html") {
          await page.waitForSelector('nav a[href="share.html"][aria-current]');
          assert.equal(page.url(), base + "share.html");
        }
        assert(
          await page.evaluate(
            () =>
              document.querySelector("h1") &&
              document.documentElement.scrollWidth <= innerWidth,
          ),
          path + " overflow " + width,
        );
        assert.equal(
          await page.$eval("header a[href$='llms.txt']", (a) => a.href),
          base + "llms.txt",
        );
        if (path === "directory.html") {
          assert(await page.$(".listing .badge.up"));
          await page.screenshot({
            path: "/tmp/where-" + width + "-" + scheme + ".png",
          });
        }
        if (path === "index.html")
          await page.screenshot({
            path: `/tmp/connect-${width}-${scheme}.png`,
          });
      }
    }
  await page.goto(base + "register/?role=imaging-server");
  await page.type("#org", "Test Team");
  await page.type("[name=github]", "tester");
  await page.type("[name=name]", "Sample Server");
  await page.select("[name=status]", "up");
  assert.equal(await page.$eval("form", (f) => f.checkValidity()), false);
  await page.type("[name=devDocsUrl]", "https://example.org/docs");
  await page.type("[name=setupUrl]", "https://example.org/setup");
  await page.type("[name=samplePatients]", "See guide");
  await page.type("[name=instructions]", "Create an account");
  await page.select("[name=clientRegistration]", "open");
  await page.click("[value=system]");
  await page.click("form .primary");
  await page.waitForSelector("#review:not([hidden])", { timeout: 2500 });
  const url = new URL(await page.$eval("#submit", (a) => a.href));
  assert.equal(url.searchParams.get("filename"), "participants/test-team.json");
  assert.deepEqual(
    problems("test-team", JSON.parse(url.searchParams.get("value"))),
    [],
  );
  await page.select("#existing", "smart-reference");
  await page.click("form .primary");
  assert.deepEqual(
    JSON.parse(await page.$eval("#output", (x) => x.textContent)),
    await Bun.file("participants/smart-reference.json").json(),
  );
  assert.match(
    await page.$eval("#submit", (a) => a.href),
    /edit\/main\/participants\/smart-reference.json/,
  );
  await page.goto(base + "register/?role=observer");
  await page.type("#org", "Lee");
  await page.type("[name=contact]", "Lee on Slack");
  await page.type("[name=name]", "Observation");
  await page.click("form .primary");
  assert.equal(await page.$eval("#review", (x) => x.hidden), false);
  assert.deepEqual(errors, []);
  console.log("All pages and registration flows passed", base);
} finally {
  await browser.close();
  server.stop();
}
