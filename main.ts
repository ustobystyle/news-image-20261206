// Entrypoint for the make.fun news-image-20261206 bounty entry.
//
// This script takes the bundled front-page image (entry.png, sitting next
// to this file), checks that it is a genuine 1024x1024 PNG under 1 MiB,
// and writes those exact bytes out to the output folder so the entry can
// be scored. It never changes the image; it only verifies and delivers it.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// The PNG signature every PNG file starts with.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
// What a well-formed PNG ends with: a 12-byte IEND chunk.
const IEND_TAIL = Buffer.from([
  0x00, 0x00, 0x00, 0x00, // length: zero
  0x49, 0x45, 0x4e, 0x44, // "IEND"
  0xae, 0x42, 0x60, 0x82, // CRC for IEND
]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Locate the image next to this script, wherever the script is run from.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

let image: Buffer;
try {
  image = readFileSync(sourcePath);
} catch {
  fail(`could not read ${sourcePath}`);
}

// 1. It must start with the PNG magic bytes.
if (image.length < PNG_SIGNATURE.length || !image.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("entry.png does not start with the PNG signature");
}

// 2. The size must fit the 1 MiB limit.
if (image.length > MAX_BYTES) {
  fail(`entry.png is ${image.length} bytes, over the ${MAX_BYTES} byte limit`);
}

// 3. Width and height live in the IHDR chunk: bytes 16-19 are the width
//    and bytes 20-23 are the height, both big-endian 32-bit integers.
if (image.length < 24) {
  fail("entry.png is too short to hold a PNG header");
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

// 4. It must end with a proper IEND chunk.
if (image.length < IEND_TAIL.length || !image.subarray(image.length - 12).equals(IEND_TAIL)) {
  fail("entry.png does not end with a valid IEND chunk");
}

// 5. Write the bytes out fresh (a plain write, so no file metadata or
//    permission bits are carried over from the source file) into the
//    output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  fail(`could not create output directory ${outDir}`);
}
const outPath = join(outDir, "entry.png");
try {
  writeFileSync(outPath, image);
} catch {
  fail(`could not write ${outPath}`);
}

// 6. Read the written file back and make sure it matches byte for byte.
let written: Buffer;
try {
  written = readFileSync(outPath);
} catch {
  fail(`could not read back ${outPath}`);
}
if (!written.equals(image)) {
  fail("written entry.png does not match the bundled entry.png");
}

console.log(`wrote ${written.length} bytes to ${outPath}`);
