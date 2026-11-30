// Donut Duel: The 1 kg High-Protein Recipe — u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
// One complete donut recipe for 1 kg of high-protein (bread) flour: exact amounts of
// flour, yeast, sugar, eggs, milk, butter and salt; kneading, proofing and frying
// steps with times and temperatures; two topping variations; and three fail-proof
// tips. The program writes it to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in
// for /output outside the grader) and checks the gate first: 1 to 1000 characters
// of UTF-8 text, not only white space.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `1kg High-Protein Donuts (makes 24): 1000g bread flour, 14g instant yeast, 120g sugar, 12g salt, 3 eggs, 500ml warm milk (40\u00b0C), 80g soft butter. Bloom yeast in warm milk with 1 tbsp sugar for 10 min till foamy. Mix flour, sugar and salt; add eggs and milk; rest 20 min, then knead 8 min. Work in the butter; knead 10 min until smooth with a full windowpane. Proof 60-90 min till doubled. Roll 1.5cm thick, cut 8cm rings, proof 30-40 min till puffy. Fry at 175-180\u00b0C, 60-90s per side, till deep golden. Drain on a wire rack. Toppings: vanilla glaze (200g icing sugar, 3 tbsp milk, 1 tsp vanilla) or cinnamon sugar (150g caster sugar, 2 tsp cinnamon). Tips: 1) hold oil at 175-180\u00b0C, cooler oil soaks in and turns donuts greasy; 2) proof till a poke springs back slowly, never over-proof or they collapse; 3) drain on a rack, never paper towels, so the crust stays crisp and the crumb soft.`;

const MAX_CHARS = 1000;

const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
  console.error(`main.ts: entry is ${trimmed.length} characters (gate wants 1-${MAX_CHARS})`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`main.ts: wrote entry.txt (${trimmed.length} chars, gate 1-${MAX_CHARS})`);
