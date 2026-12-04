// news-image-20261204 entrypoint (Node 22, standard library only).
// Writes the 1024x1024 world-news image for Friday 4 December 2026
// to the output directory. The artwork ships beside this file as entry.png;
// the program verifies it and copies it out, so two runs are identical.
// Headlines: Russia attacks Ukraine a third straight day, UAE quits Sudan Quad, UN seeks $2.8bn for Horn of Africa.
// Data bar: $2.8bn UN appeal, 5.5 Turkey quake, 3rd day of attacks, Game 7 Gukesh draw, 5,366 Nepal toll, 132nd Amendment.
// The bundled image is the entry: no network, no drawing at run time.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MAX = 1_048_576;
const MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const PW = 1024;
const PH = 1024;

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "entry.png");
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(bytes) {
  for (let i = 0; i < MAGIC.length; i++) {
    if (bytes[i] !== MAGIC[i]) fail("entry.png is not a PNG file");
  }
  if (bytes.length > MAX) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
  }
  // IHDR chunk: width at bytes 16-19, height at bytes 20-23 (big-endian).
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== PW || height !== PH) {
    fail(`entry.png is ${width}x${height}, expected ${PW}x${PH}`);
  }
  return bytes;
}

function main() {
  if (!existsSync(src)) fail("bundled entry.png is missing");
  const artwork = validate(readFileSync(src));
  mkdirSync(target, { recursive: true });
  const outPath = join(target, "entry.png");
  writeFileSync(outPath, artwork);
  const again = readFileSync(outPath);
  if (again.length !== artwork.length || !again.equals(artwork)) {
    fail("output did not round-trip byte-for-byte");
  }
  console.log(`wrote ${outPath} (${artwork.length} bytes)`);
}

main();
