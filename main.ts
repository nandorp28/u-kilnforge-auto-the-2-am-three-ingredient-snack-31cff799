import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "2 AM Spam-Fat Crispy Rice",
  "Ingredients (3): 200g cold leftover rice, 60g Spam, 1 egg.",
  "1. Dice Spam small; fry in a dry nonstick pan, medium-high, 3 minutes, until edges caramelise and fat pools.",
  "2. Press rice over it into a flat 1cm cake. Leave untouched 3 minutes so the bottom fries lacy-gold in the Spam fat — no oil needed.",
  "3. Crack egg on top, lid on 90 seconds, until white sets and yolk still wobbles.",
  "Slide onto a plate, break the yolk over the crisp rice. Salty, crunchy, runny: diner hash from three leftovers, one pan, eaten standing at the stove.",
].join("\n");

if (entry.trim().length === 0 || entry.length > 600) {
  throw new Error(`entry outside the 1-600 character gate: ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  throw new Error("read-back mismatch: entry.txt does not match the recipe");
}
console.log(`wrote ${entry.length} characters to ${outPath}`);
