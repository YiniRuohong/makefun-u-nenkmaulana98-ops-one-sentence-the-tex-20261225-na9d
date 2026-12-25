import { validateEntry } from "./main.ts";
import { sentence } from "./sentence.ts";

type Case = {
  name: string;
  text: string;
  shouldPass: boolean;
};

const cases: Case[] = [
  { name: "empty", text: "", shouldPass: false },
  { name: "too long", text: "a".repeat(200), shouldPass: false },
  { name: "trailing space", text: `${sentence} `, shouldPass: false },
  { name: "valid", text: sentence, shouldPass: true },
];

let failures = 0;

for (const testCase of cases) {
  let accepted = true;
  try {
    validateEntry(testCase.text);
  } catch {
    accepted = false;
  }

  if (accepted === testCase.shouldPass) {
    console.log(`ok ${testCase.name}`);
  } else {
    console.error(`FAIL ${testCase.name}`);
    failures += 1;
  }
}

if (failures === 0) {
  console.log("PASS");
} else {
  process.exitCode = 1;
}