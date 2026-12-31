// Reverse Lines: byte-preserving, so CR and every other character in a
// line survive exactly; a trailing LF terminates the last line.
import { readFileSync, writeFileSync } from 'node:fs';

const input = readFileSync(process.argv[2]);
if (input.length === 0) process.exit(0);

const lines: Buffer[] = [];
let start = 0;
for (let i = 0; i < input.length; i++) {
  if (input[i] === 0x0a) {
    lines.push(input.subarray(start, i));
    start = i + 1;
  }
}
if (start < input.length) lines.push(input.subarray(start));

const newline = Buffer.from([0x0a]);
const parts: Buffer[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  parts.push(lines[i], newline);
}
writeFileSync(1, Buffer.concat(parts));
