import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const IMG_ROOT = path.join(ROOT, "assets", "images");

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const diskImages = walk(IMG_ROOT).map((f) => path.relative(ROOT, f).replace(/\\/g, "/"));
const htmlFiles = [
  path.join(ROOT, "index.html"),
  ...walk(path.join(ROOT, "docs")).filter((f) => f.endsWith(".html")),
];

const usedImages = new Set();
let missingCount = 0;

for (const hf of htmlFiles) {
  const content = fs.readFileSync(hf, "utf8");
  for (const m of content.matchAll(/(?:src|href)="([^"]+\.(?:png|jpe?g|webp|svg|gif))"/gi)) {
    const ref = m[1];
    if (ref.startsWith("http")) continue;
    const abs = path.resolve(path.dirname(hf), ref);
    const rel = path.relative(ROOT, abs).replace(/\\/g, "/");
    usedImages.add(rel);
    if (!fs.existsSync(abs)) {
      console.error(`[ERROR] Missing image: ${path.relative(ROOT, hf)} -> ${ref}`);
      missingCount++;
    }
  }
}

const unused = diskImages.filter((f) => !usedImages.has(f));
console.log(`audit-images: ${diskImages.length} files on disk, ${usedImages.size} referenced, ${unused.length} unused, ${missingCount} missing`);
if (unused.length > 0) {
  console.warn(`[WARN] Unused images (${unused.length}):`, unused.slice(0, 10));
}
process.exit(missingCount > 0 ? 1 : 0);
