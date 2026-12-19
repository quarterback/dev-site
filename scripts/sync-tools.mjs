// Keeps the package descriptions in the open source section in step with the GitHub
// profile README (quarterback/quarterback), the one place they are kept. Runs on every
// Vercel build: for each npm package in the README table, it replaces the first paragraph
// of the matching entry in index.html. Without network it uses data/profile-readme.md.
import { readFileSync, writeFileSync } from "node:fs";

const URL = "https://raw.githubusercontent.com/quarterback/quarterback/main/README.md";
const CACHE = "data/profile-readme.md";
const PAGE = "index.html";

async function readme() {
  try {
    const r = await fetch(URL, { signal: AbortSignal.timeout(10000) });
    if (r.ok) {
      const t = await r.text();
      if (t.includes("| Package |")) { writeFileSync(CACHE, t); return t; }
    }
  } catch {}
  return readFileSync(CACHE, "utf8");
}

const desc = new Map([...(await readme()).matchAll(/^\| \*\*([\w-]+)\*\* \| (.*?) \|$/gm)].map((m) => [m[1], m[2].trim()]));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/’/g, "&rsquo;");

let html = readFileSync(PAGE, "utf8");
const start = html.indexOf('id="open-source"');
const end = html.indexOf("</section>", start);
let seg = html.slice(start, end);
let n = 0;
seg = seg.replace(/<article[\s\S]*?<\/article>/g, (a) => {
  const link = a.match(/npmjs\.com\/package\/([\w-]+)"/);
  const title = (a.match(/<h3>([\s\S]*?)<\/h3>/) || [, ""])[1].replace(/<[^>]+>/g, "").trim();
  const name = link && desc.has(link[1]) ? link[1] : desc.has(title) ? title : null;
  if (!name) return a;
  n++;
  return a.replace(/(<div>)<p>[\s\S]*?<\/p>/, `$1<p>${esc(desc.get(name))}</p>`);
});
html = html.slice(0, start) + seg + html.slice(end);
writeFileSync(PAGE, html);

// The same tools list in llms.txt, as a "## Tools" section ahead of "## Profiles".
const block = "## Tools\n\n" + [...desc].map(([k, d]) => `- [${k}](https://www.npmjs.com/package/${k}): ${d}\n`).join("") + "\n";
let llms = readFileSync("llms.txt", "utf8").replace(/## Tools\n[\s\S]*?(?=## )/, "");
writeFileSync("llms.txt", llms.replace("## Profiles", block + "## Profiles"));
console.log(`sync-tools: ${n} descriptions`);
