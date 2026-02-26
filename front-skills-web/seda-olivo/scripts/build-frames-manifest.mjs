/**
 * build-frames-manifest.mjs
 * Reads /public/frames, filters image files, sorts by number in filename,
 * and writes public/frames/manifest.json as an array of paths.
 *
 * Connected via "predev" and "prebuild" in package.json.
 */

import { readdirSync, writeFileSync } from "fs";
import { join, extname } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const FRAMES_DIR = join(__dirname, "..", "public", "frames");
const OUTPUT = join(FRAMES_DIR, "manifest.json");
const VALID_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function extractNumber(filename) {
  const match = filename.match(/(\d+)/g);
  if (match) return parseInt(match[match.length - 1], 10);
  return null;
}

try {
  const files = readdirSync(FRAMES_DIR)
    .filter((f) => {
      const ext = extname(f).toLowerCase();
      return VALID_EXT.has(ext) && f !== "manifest.json";
    })
    .sort((a, b) => {
      const numA = extractNumber(a);
      const numB = extractNumber(b);
      if (numA !== null && numB !== null) return numA - numB;
      if (numA !== null) return -1;
      if (numB !== null) return 1;
      return a.localeCompare(b);
    });

  const paths = files.map((f) => `/frames/${f}`);

  writeFileSync(OUTPUT, JSON.stringify(paths, null, 2), "utf-8");
  console.log(
    `✅ Frames manifest generated: ${paths.length} frames → public/frames/manifest.json`
  );
} catch (err) {
  console.error("❌ Error building frames manifest:", err.message);
  process.exit(1);
}
