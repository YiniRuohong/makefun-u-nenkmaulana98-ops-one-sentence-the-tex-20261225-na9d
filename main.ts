import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

export function validateEntry(text: string): string {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  return text;
}

const entry =
  "i know we haven't talked in two years, but a guy just got on the bus with a full-size office chair and i thought of you.";

async function main(): Promise<void> {
  const text = validateEntry(entry);
  const outputPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${text}\n`, "utf8");
  console.log(text.length);
}

const isMain =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (isMain) {
  await main();
}