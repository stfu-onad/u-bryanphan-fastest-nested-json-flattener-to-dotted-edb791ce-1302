// Pairs-scatter flattener: one recursive walk per row records
// [columnIndex, csvCell] pairs; columns are then sorted once and each
// row's pairs are scattered into a sparse cell array for joining.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const data = JSON.parse(readFileSync(inDir + "/" + name, "utf8"));

const NEEDS_QUOTE = /[",\r\n]/;
function quote(s) {
  return NEEDS_QUOTE.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

// Flatten each row to [columnIndex, csvCell, columnIndex, csvCell, ...],
// assigning column indices in first-seen order. Cells are stored already
// CSV-quoted where needed (numbers and booleans never need quoting).
const colIndex = Object.create(null);
const colNames = [];
const rows = new Array(data.length);

function walk(obj, prefix, row) {
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const v = obj[k];
    const key = prefix ? prefix + "." + k : k;
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      walk(v, key, row);
    } else {
      let idx = colIndex[key];
      if (idx === undefined) {
        idx = colNames.length;
        colIndex[key] = idx;
        colNames.push(key);
      }
      row.push(
        idx,
        v === null ? "" :
        typeof v === "string" ? quote(v) :
        Array.isArray(v) ? quote(JSON.stringify(v)) :
        String(v)
      );
    }
  }
}

const nRows = data.length;
for (let i = 0; i < nRows; i++) {
  const row = [];
  walk(data[i], "", row);
  rows[i] = row;
}

// Default string sort: UTF-16 code-unit order, as the rules require.
const names = colNames.slice().sort();
const remap = new Array(colNames.length);
for (let i = 0; i < names.length; i++) remap[colIndex[names[i]]] = i;

const parts = new Array(rows.length + 1);
parts[0] = names.map(quote).join(",");
for (let r = 0; r < rows.length; r++) {
  const row = rows[r];
  const cells = new Array(names.length); // holes join as empty cells
  for (let i = 0; i < row.length; i += 2) {
    const v = row[i + 1];
    if (v !== "") cells[remap[row[i]]] = v;
  }
  parts[r + 1] = cells.join(",");
}

const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
writeFileSync(outDir + "/" + outName, parts.join("\n") + "\n");
