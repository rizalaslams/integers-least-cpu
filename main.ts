// Eight Million Integers, Least CPU Wins — one-pass byte scanner.
// Reads every <id>.in from the input mount, writes count/sum/min/max (4 lines)
// to <id>.out. Sum stays exact: at most 8e6 * 1e9 = 8e15 < 2^53.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const buf = readFileSync(join(inputDir, name));
  const len = buf.length;

  // min/max from Infinity: no first-number branch inside the hot loop
  let count = 0;
  let sum = 0;
  let min = Infinity;
  let max = -Infinity;

  let i = 0;
  while (i < len) {
    const b = buf[i];
    // every byte below 33 is whitespace (space/tab/LF/CR; inputs hold no other
    // bytes below the minus sign's 45), so one compare replaces four
    if (b <= 32) {
      i++;
      continue;
    }
    let neg = false;
    if (b === 45) {
      neg = true;
      i++;
    }
    // digits four at a time down one multiply-add chain (a 10-digit number
    // costs ~2 loop iterations), falling back to a two-digit then single-digit
    // step at the tail. Digit tests use !(d >= 0 && d <= 9): reads past the end
    // yield NaN, and NaN fails both comparisons, so the chain breaks (a
    // d < 0 || d > 9 test would read NaN as a digit and never stop)
    let n = 0;
    for (;;) {
      const d1 = buf[i] - 48;
      if (!(d1 >= 0 && d1 <= 9)) break;
      const d2 = buf[i + 1] - 48;
      if (!(d2 >= 0 && d2 <= 9)) {
        n = n * 10 + d1;
        i++;
        break;
      }
      const d3 = buf[i + 2] - 48;
      const d4 = buf[i + 3] - 48;
      if (d3 >= 0 && d3 <= 9 && d4 >= 0 && d4 <= 9) {
        n = n * 10000 + ((d1 * 10 + d2) * 10 + d3) * 10 + d4;
        i += 4;
        continue;
      }
      n = n * 100 + d1 * 10 + d2;
      i += 2;
    }
    const v = neg ? -n : n;
    if (v < min) min = v;
    if (v > max) max = v;
    sum += v;
    count++;
  }

  writeFileSync(join(outputDir, name.slice(0, -3) + ".out"), `${count}\n${sum}\n${min}\n${max}\n`);
}
