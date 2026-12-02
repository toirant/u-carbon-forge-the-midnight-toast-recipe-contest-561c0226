// Midnight Brown-Butter Honey Toast — make.fun entry
// Writes one short toast recipe (one slice of bread, at most four
// ordinary pantry ingredients) to /output/entry.txt, then reads it
// back and checks it against the bounty gate: UTF-8 text, 1-600
// characters, not only whitespace.
//
// Usage: node main.ts
//   ENTRY_OUTPUT overrides the output path (for local testing only).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The recipe: one thick slice of sourdough plus exactly four pantry
// staples — salted butter, honey, cinnamon, flaky sea salt. The twist
// is browning the butter and blooming the honey in it, so the toast
// gets a nutty caramel glaze instead of plain melted butter.
const RECIPE = [
  "Midnight Brown-Butter Honey Toast",
  "",
  "One thick slice of sourdough. Four pantry staples: salted butter, honey, cinnamon, flaky sea salt.",
  "",
  "Toast the sourdough until golden and crisp at the edges. Melt 2 tablespoons of butter in a small pan until it foams and turns nutty golden-brown. Swirl in 1 tablespoon of honey until it bubbles and smells like caramel. Pour the molten honey-butter over the toast so it pools in the crumb. Dust with 1/4 teaspoon of cinnamon and a pinch of flaky sea salt. Five minutes, no special equipment. Eat at once, while the edges still crackle and the butter soaks in.",
  "",
].join("\n");

function main(): void {
  // Create the output directory if needed. Never delete it: the
  // grader mounts it and runs this program as an unprivileged user.
  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, RECIPE, "utf8");

  // Read the entry back and verify the gate before exiting.
  const written = readFileSync(OUTPUT, "utf8");
  if (written !== RECIPE) {
    throw new Error("entry.txt does not match the recipe text");
  }
  if (written.length < 1 || written.length > 600) {
    throw new Error(`entry is ${written.length} characters; gate needs 1-600`);
  }
  if (written.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  console.log(`Wrote ${written.length} characters to ${OUTPUT}`);
}

main();
