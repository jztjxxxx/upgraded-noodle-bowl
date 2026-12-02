// Miso-Peanut Bowl — one pack of instant noodles, seriously upgraded.
// Writes the recipe to /output/entry.txt and self-checks it fits the
// 1–1000 character gate (UTF-8 text, not only whitespace). The count
// uses code points, the same unit the sealed scorer counts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Miso-Peanut Bowl (one 85 g pack)

Broth: half the seasoning sachet, miso 1 tbsp (15 g), peanut butter 1 tbsp (16 g), rice vinegar 1 tsp, chilli crisp 1 tsp, sesame oil 1 tsp. Protein: sliced pork 60 g. Vegetables: spinach 40 g, spring onion 1. Egg: 1 large. Top: sesame seeds 1 tsp (3 g).

Boil 500 ml water; add the egg, cook 6½ minutes on medium heat, cool 1 minute, peel, halve. Reboil, add noodles, cook 2½ minutes. Meanwhile whisk the boost with 2 tbsp hot noodle water in the bowl. In the last minute add pork and spinach. Pour over, stir, top with egg, spring onion, sesame seeds. Eat at once.

Variations: Breakfast — 2 bacon rashers for the pork, crisped 2 minutes a side, crumbled over. Veggie — 80 g tofu cubes and 30 g sweetcorn for the pork, lime juice for the vinegar.

Tips: (1) Undercook noodles 30 seconds; they finish in the hot bowl and stay springy. (2) Half the sachet only; miso and peanut butter already salt the broth. (3) Eat within 5 minutes; never reheat a dressed bowl.`;

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1–1000 characters, got ${chars}`);
}
if (!RECIPE.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, RECIPE, "utf8");
console.log(
  `Wrote ${outFile} (${chars} characters, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`,
);
