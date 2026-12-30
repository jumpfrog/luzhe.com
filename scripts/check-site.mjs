import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const BASE_PATH = (process.env.BASE_PATH ?? "/").replace(/\/+$/, "");
const SKIP_DIRS = new Set(["node_modules", ".git", ".work", ".playwright-cli", "docs", "src", "scripts"]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function resolveLocal(target) {
  let clean = target.split("#")[0].split("?")[0];
  if (!clean) return null;
  if (BASE_PATH && clean.startsWith(BASE_PATH)) {
    clean = clean.slice(BASE_PATH.length) || "/";
  }
  if (!clean.startsWith("/")) return null;
  const relative = clean.replace(/^\/+/, "");
  const candidate = path.join(ROOT, relative);
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  const indexCandidate = path.join(candidate, "index.html");
  if (fs.existsSync(indexCandidate)) return indexCandidate;
  return candidate;
}

const htmlFiles = walk(ROOT).filter((file) => file.endsWith(".html"));
const errors = [];
let linkCount = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(ROOT, file);

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(?:https?:|mailto:|tel:|data:|#)/.test(target)) continue;
    linkCount += 1;
    const resolved = resolveLocal(target);
    if (!resolved || !fs.existsSync(resolved)) {
      errors.push(`${rel}: broken local link ${target}`);
    }
  }

  const isRedirect = /http-equiv="refresh"/i.test(html);
  if (isRedirect) continue;

  if (rel !== "404.html") {
    const h1 = (html.match(/<h1[ >]/g) || []).length;
    if (h1 !== 1) errors.push(`${rel}: expected 1 H1, found ${h1}`);
    if (!html.includes('rel="canonical"')) errors.push(`${rel}: missing canonical`);
    if (!html.includes('name="description"')) errors.push(`${rel}: missing meta description`);
    if (!html.includes("application/ld+json")) errors.push(`${rel}: missing JSON-LD`);
  }

  if (/<body class="[^"]*\broute-page\b/.test(html)) {
    const faq = (html.match(/class="faq-card"/g) || []).length;
    if (faq < 3) errors.push(`${rel}: expected at least 3 FAQ items, found ${faq}`);
  }
}

const required = [
  "index.html",
  "404.html",
  "about/index.html",
  "hiking-in-china/index.html",
  "destinations/index.html",
  "gear/index.html",
  "sitemap.xml",
  "robots.txt",
  "assets/css/style.css",
  "assets/js/site.js",
];

for (const rel of required) {
  if (!fs.existsSync(path.join(ROOT, rel))) errors.push(`missing required file: ${rel}`);
}

if (errors.length) {
  console.error(`Site check failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Site check passed: ${htmlFiles.length} HTML pages, ${linkCount} local links checked.`);
