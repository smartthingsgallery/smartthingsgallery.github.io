import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");

function walk(dir, ext) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "dev-harness" || entry.name === "node_modules" || entry.name === "pages") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (!ext || full.endsWith(ext)) out.push(full);
  }
  return out;
}

const htmlFiles = walk(ROOT, ".html");
let errors = 0;
let warnings = 0;
let linkCount = 0;
let imgCount = 0;

for (const hf of htmlFiles) {
  const rel = path.relative(ROOT, hf);
  const content = fs.readFileSync(hf, "utf8");

  if (!/<!doctype html>/i.test(content)) {
    console.error(`[ERROR] Missing doctype: ${rel}`);
    errors++;
  }
  if (!/<html[^>]+lang="ko"/i.test(content)) {
    console.warn(`[WARN] Missing lang="ko": ${rel}`);
    warnings++;
  }
  if (!/<title>[^<]+<\/title>/i.test(content)) {
    console.error(`[ERROR] Missing <title>: ${rel}`);
    errors++;
  }

  // Check local href & src
  const refs = [...content.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const r of refs) {
    if (!r || r.startsWith("http") || r.startsWith("#") || r.startsWith("mailto:") || r.startsWith("data:")) continue;
    const clean = r.split("#")[0].split("?")[0];
    if (!clean) continue;
    linkCount++;
    const target = path.resolve(path.dirname(hf), clean);
    if (!fs.existsSync(target)) {
      console.error(`[ERROR] Broken ref in ${rel}: ${r}`);
      errors++;
    }
  }

  // Check img alt
  for (const m of content.matchAll(/<img\b([^>]*)>/gi)) {
    imgCount++;
    if (!/\balt="/i.test(m[1])) {
      console.warn(`[WARN] <img> missing alt in ${rel}`);
      warnings++;
    }
  }

  // Check leftover Notion tags
  for (const tag of ["notion-file-block://", "<callout", "<toggle", "<columns>", "<image ", "<video "]) {
    if (content.includes(tag)) {
      console.error(`[ERROR] Leftover Notion tag (${tag}) in ${rel}`);
      errors++;
    }
  }
}

console.log(`static-check: ${htmlFiles.length} HTML files, ${linkCount} local refs, ${imgCount} images`);
console.log(`result: ${errors} errors, ${warnings} warnings`);
process.exit(errors > 0 ? 1 : 0);
