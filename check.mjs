// run with "node check.mjs" after editing: every file, section link and outside link must be right
import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const html = read("index.html"), css = read("style.css");
const all = (re, s = html) => [...s.matchAll(re)].map((m) => m[1]);

const files = [...all(/\s(?:src|poster)="([^"]+)"/g), ...all(/<link[^>]+href="([^"]+)"/g), ...all(/url\(([^)]+)\)/g, css)];
for (const f of files) assert(existsSync(new URL(f, import.meta.url)), `missing file: ${f}`);

const sections = all(/<section id="([^"]+)"/g);
for (const id of [...all(/href="#([^"]+)"/g), ...all(/data-for="([^"]+)"/g)]) assert(sections.includes(id), `no section called: ${id}`);

for (const url of all(/href="(https?:[^"]+)"/g)) assert.equal(url, "https://www.instagram.com/omarsvisual/");
console.log(`ok: ${files.length} files, ${sections.length} sections`);
