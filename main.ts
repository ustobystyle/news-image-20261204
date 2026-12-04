// news-image-20261204 — entrypoint (Node 22, standard library only, no network).
// Ships the finished front page for Friday 4 December 2026: the 1024x1024
// artwork is bundled next to this file as entry.png. This program checks the
// image (PNG signature, exact size, 1 MiB cap) and copies it byte-for-byte
// to the output directory, so running it twice gives identical bytes.
// Cover stories: Kyiv mourns after a third day of strikes; UAE quits the
// Sudan Quad; the UN seeks $2.8bn for the Horn of Africa.
// Data bar: $2.8bn appeal, 5.5 Corum quake, 3rd day of strikes, Game 7
// Gukesh draw, 5,366 Nepal toll, 132nd Amendment.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// PNG magic bytes (89 50 4E 47 0D 0A 1A 0A).
const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const LIMIT = 1048576; // 1 MiB
const SIDE = 1024; // required width and height in pixels

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = resolve(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function die(reason) {
  process.stderr.write(`error: ${reason}\n`);
  process.exit(1);
}

// Read width/height out of the IHDR chunk (bytes 16-19 and 20-23,
// big-endian). The file must be at least 24 bytes for these to exist.
function dimensions(picture) {
  return {
    w: picture.readUInt32BE(16),
    h: picture.readUInt32BE(20),
  };
}

function inspect(picture) {
  if (picture.length < 24) die("entry.png is too short to be a PNG image");
  if (!picture.subarray(0, 8).equals(SIGNATURE)) {
    die("entry.png does not start with the PNG signature");
  }
  if (picture.length > LIMIT) {
    die(`entry.png is ${picture.length} bytes, above the 1 MiB limit`);
  }
  const { w, h } = dimensions(picture);
  if (w !== SIDE || h !== SIDE) {
    die(`entry.png is ${w}x${h}, expected ${SIDE}x${SIDE}`);
  }
}

function run() {
  let picture;
  try {
    picture = readFileSync(inputPath);
  } catch {
    die("bundled entry.png is missing");
  }
  inspect(picture);
  mkdirSync(outDir, { recursive: true });
  const destination = resolve(outDir, "entry.png");
  // Write fresh bytes out rather than copying the file, so no permission
  // bits are carried over from the read-only repo mount.
  writeFileSync(destination, picture);
  const written = readFileSync(destination);
  if (!written.equals(picture)) {
    die("output did not round-trip byte-for-byte");
  }
  console.log(`wrote ${destination} (${picture.length} bytes)`);
}

run();
