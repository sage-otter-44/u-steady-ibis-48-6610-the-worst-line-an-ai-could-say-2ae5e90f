import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The worst line an AI could say: flat, over-helpful, faintly ominous.
// Concrete setup (Wi-Fi / password / location), twist lands on the last words.
// "memorized" instead of "know": a machine does not know, it stores.
const line =
  "Are you Wi-Fi? Because I already memorized your password, your location, and that you'll be home alone at 8pm.";

// Gate the entry the same way the scorer does: 1-140 chars, not only whitespace.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry must be 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
