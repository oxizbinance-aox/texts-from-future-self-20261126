// Texts From Your Future Self — one-liner entry.
// The entry writes the final line to /output/entry.txt and then
// re-reads that file to prove the bytes on disk match exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Future you here. Delete that 2am text. I'm still apologizing in 2031.";

const target = "/output/entry.txt";

// Make sure the destination folder exists before writing.
mkdirSync("/output", { recursive: true });

// Write the line followed by a single trailing newline.
writeFileSync(target, line + "\n", "utf8");

// Read the file back and compare it against the line we intended.
// The check is strict: same characters AND same length, so a
// truncated or padded write can never slip through silently.
const onDisk = readFileSync(target, "utf8");
const trimmed = onDisk.replace(/\n$/, "");
if (trimmed !== line || trimmed.length !== line.length) {
  throw new Error(
    `Verification failed: /output/entry.txt does not match the intended line.\n` +
      `Expected (${line.length} chars): ${JSON.stringify(line)}\n` +
      `Found    (${trimmed.length} chars): ${JSON.stringify(trimmed)}`,
  );
}

// Exactly one trailing newline is allowed; anything else is a defect.
if (onDisk !== line + "\n") {
  throw new Error(
    `Verification failed: unexpected bytes around the line in /output/entry.txt ` +
      `(expected the line plus exactly one trailing newline).`,
  );
}

console.log(line);
console.log(`Wrote ${line.length} characters to ${target} — verified byte-for-byte.`);
