import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const practicesDir = join(process.cwd(), "practices");
const pages = readdirSync(practicesDir).filter((name) => name.endsWith(".html"));
const guides = pages.filter((name) => name !== "index.html");

function read(name) {
  return readFileSync(join(practicesDir, name), "utf8");
}

test("practices hub links to every guide", () => {
  const hub = read("index.html");
  assert.ok(guides.length >= 5);
  for (const guide of guides) {
    assert.ok(hub.includes(`href="./${guide}"`), `hub links to ${guide}`);
  }
});

test("home page links to the practices hub", () => {
  const home = readFileSync(join(process.cwd(), "index.html"), "utf8");
  assert.ok(home.includes('href="./practices/index.html"'));
});

for (const name of pages) {
  test(`${name} has the shared page structure`, () => {
    const html = read(name);
    assert.match(html, /<html lang="en-CA">/);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "exactly one h1");
    assert.ok(html.includes('<a class="skip-link" href="#main-content">'), "skip link");
    assert.ok(html.includes('<main id="main-content">'), "main landmark");
    assert.ok(html.includes("not financial advice"), "advice disclaimer");
    assert.ok(!html.includes("fonts.googleapis.com"), "no third-party font requests");
    assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/4.0/"), "content licence");
  });
}

for (const name of guides) {
  test(`${name} cites dated official sources`, () => {
    const html = read(name);
    const sources = html.split('<h2 id="sources">')[1] ?? "";
    assert.ok(sources.length > 0, "has a Sources section");
    assert.match(sources, /https:\/\/www\.(canada\.ca|bankofcanada\.ca)\//);
    assert.match(sources, /checked \d{4}-\d{2}-\d{2}/);
  });

  test(`${name} tables have captions and header cells`, () => {
    const html = read(name);
    const tables = html.match(/<table>[\s\S]*?<\/table>/g) ?? [];
    for (const table of tables) {
      assert.match(table, /<caption/);
      assert.match(table, /<th scope="col"/);
    }
  });
}
