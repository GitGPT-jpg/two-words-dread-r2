// Two Words of Dread — make.fun entry.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Writes nothing inside this repository: the grading sandbox mounts /bot read-only.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line = "Mom's calling";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Exactly two words, no trailing newline: the scorer counts every byte against the cap.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
