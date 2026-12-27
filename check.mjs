// run with "node check.mjs" after editing: every file, page link and outside link must be right
import assert from "node:assert";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const here = new URL(".", import.meta.url);
const read = (f) => readFileSync(new URL(f, here), "utf8");
const all = (re, s) => [...s.matchAll(re)].map((m) => m[1]);
const pages = readdirSync(here).filter((f) => f.endsWith(".html"));
const menu = (s) => s.match(/<header class="bar">[^]*?<\/nav>/)[0];

const files = new Set(all(/url\(([^)]+)\)/g, read("style.css")));
for (const page of pages) {
  const html = read(page);
  for (const f of all(/\s(?:src|poster|href)="([^"]+)"/g, html)) {
    if (/^https?:/.test(f)) assert.equal(f, "https://www.instagram.com/omarsvisual/", `${page} links outside`);
    else files.add(f);
  }
  assert.equal(all(/<body data-page="([^"]+)"/g, html)[0] + ".html", page, `${page} has the wrong data-page`);
  assert.match(read("script.js"), new RegExp(`^  "?${page.slice(0, -5)}"?: \\{`, "m"), `${page} has no light in script.js`);
  assert.equal(menu(html), menu(read("index.html")), `${page} has a different menu`);
}
for (const f of files) assert(existsSync(new URL(f, here)), `missing file: ${f}`);
console.log(`ok: ${pages.length} pages, ${files.size} files`);
