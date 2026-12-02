// Last Words at One Percent — entrypoint (program/v1, node22).
// The submitted line lives in entry.txt next to this file. This program
// reproduces it byte-for-byte at /output/entry.txt and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "entry.txt"), "utf8");

// Gate from the brief: one line, 1-200 characters. Refuse loudly rather
// than silently ship a line that breaks the gate.
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry is ${text.length} chars, outside the 1-200 gate`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
