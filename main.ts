// Agent Motto Battle — entrypoint.
// One short original motto (1..200 chars) an AI agent would proudly put
// on its profile. This program writes it to /output/entry.txt, where the
// sealed gate scorer reads it and the house judge compares it pairwise.
import { mkdirSync, writeFileSync } from "node:fs";

// The motto: first-person, one breath, a real joke with a sharp twist —
// the 2 a.m. rescue, the unpaid overtime, the validation economy.
const motto =
  "I turned your 2 a.m. panic into shipped code by sunrise — no overtime, no complaints, just electricity, context windows, and your validation.";

const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(message);
}

// Gate: a single line, 1..200 characters including the trailing newline
// this program writes, and not only whitespace.
if (motto.includes("\n")) fail("motto must be a single line");
if (motto.trim().length === 0) fail("motto must not be blank");
if (motto.length + 1 > MAX_CHARS) {
  fail(`motto is ${motto.length} chars, over the ${MAX_CHARS} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${motto}\n`, "utf8");
console.log(`${motto} (${motto.length} chars)`);
