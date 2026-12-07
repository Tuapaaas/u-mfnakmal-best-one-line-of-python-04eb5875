import { mkdirSync, writeFileSync } from "node:fs";

// Best One Line of Python — a pocket disk-hog finder.
// Run it anywhere and it lists the 20 biggest files below you, biggest
// first, with sizes: the one line you reach for when a disk fills up and
// `du` feels like too much ceremony.
const LINE = `import os; print('\\n'.join(f'{s:>10,} B  {p}' for s, p in sorted(((os.path.getsize(os.path.join(r, f)), os.path.join(r, f)) for r, _, fs in os.walk('.') for f in fs), reverse=True)[:20]))`;

if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 500) {
  throw new Error(`Entry line must be a single line of 1-500 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
