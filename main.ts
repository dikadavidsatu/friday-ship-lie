// The Friday Ship Lie-Off — the lie told right before shipping on a Friday.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: the feature-flag self-deception, punch at the end.
const entry =
  "The feature flag is off, so I'm not shipping the feature on a Friday — I'm just giving it a key to the building.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

console.log(entry);
console.log(`characters: ${entry.length}`);
