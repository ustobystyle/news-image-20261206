// news-image-20261206 entrypoint.
// Entry for Sunday 6 December 2026: 39 stories from 4 regions in one
// 1024x1024 newspaper front page (see README.md for the story list).
// Reads the bundled 1024x1024 entry.png next to this file, checks it is a
// real PNG of the right size and under the 1 MiB cap, then writes the exact
// same bytes into $MAKEFUN_OUTPUT_DIR as entry.png (no copyFileSync, so no
// permission bits are carried over) and re-reads the output to prove it is
// byte-identical. Node standard library only; no network.
const fs = require("node:fs");
const path = require("node:path");

const MAX_BYTES = 1024 * 1024; // 1 MiB
const WANT_W = 1024;
const WANT_H = 1024;

// PNG file signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function die(msg) {
  console.error("main.ts: " + msg);
  process.exit(1);
}

// 1. Locate the image bundled next to this script.
const here = __dirname;
const sourcePath = path.join(here, "entry.png");
let payload;
try {
  payload = fs.readFileSync(sourcePath);
} catch (e) {
  die("cannot read bundled entry.png: " + e.message);
}

// 2. Validate the PNG signature.
if (payload.length < 33 || !payload.subarray(0, 8).equals(PNG_MAGIC)) {
  die("entry.png is not a PNG (bad signature)");
}

// 3. Read width/height out of the IHDR chunk (bytes 16..24, big-endian).
// Layout: 8-byte signature, 4-byte length, 4-byte "IHDR", then width, height.
if (payload.toString("ascii", 12, 16) !== "IHDR") {
  die("entry.png has no IHDR chunk where expected");
}
const width = payload.readUInt32BE(16);
const height = payload.readUInt32BE(20);
if (width !== WANT_W || height !== WANT_H) {
  die(`entry.png is ${width}x${height}, expected ${WANT_W}x${WANT_H}`);
}

// 4. Enforce the 1 MiB size cap.
if (payload.length > MAX_BYTES) {
  die(`entry.png is ${payload.length} bytes, over the ${MAX_BYTES} byte cap`);
}

// 4b. Confirm the file ends with a proper IEND chunk, so a truncated PNG
//     (valid header, missing tail) cannot slip through.
const IEND_TAIL = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
if (!payload.subarray(payload.length - 12).equals(IEND_TAIL)) {
  die("entry.png has no IEND chunk at the end (file may be truncated)");
}

// 5. Resolve the output directory (default /output) and make sure it exists.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const destPath = path.join(outDir, "entry.png");

// 6. Write the bytes out fresh (writeFileSync, never copyFileSync) and
//    re-read them to confirm the copy is byte-identical.
fs.writeFileSync(destPath, payload);
const written = fs.readFileSync(destPath);
if (!written.equals(payload)) {
  die("output entry.png differs from the bundled entry.png");
}

console.log(`wrote ${written.length} bytes to ${destPath}`);
