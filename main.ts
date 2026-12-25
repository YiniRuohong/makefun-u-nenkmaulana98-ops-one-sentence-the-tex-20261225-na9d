import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { sentence } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

assert.ok(
  [...sentence].length >= MIN_LENGTH &&
    [...sentence].length <= MAX_LENGTH &&
    sentence === sentence.trimEnd(),
  "sentence must be 1-199 characters and end without whitespace",
);

export function validateEntry(text: string): string {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`,
    );
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

async function main(): Promise<void> {
  const text = validateEntry(sentence);
  const outputPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${text}\n`, "utf8");
  console.log(`wrote ${text.length} characters`);
}

const isMain =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (isMain) {
  await main();
}