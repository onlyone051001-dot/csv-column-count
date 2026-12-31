import { readFileSync } from "node:fs";

const text = readFileSync(process.argv[2] ?? 0, "utf8");
const lines = text === "" ? [] : text.split("\n");
if (lines.at(-1) === "") {
  lines.pop(); // a trailing newline ends the last row, it is not an extra row
}

for (const line of lines) {
  let columns = 1;
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        i++; // doubled quote inside a quoted field: escaped, stay quoted
      } else {
        quoted = !quoted;
      }
    } else if (ch === "," && !quoted) {
      columns++;
    }
  }
  console.log(columns);
}
