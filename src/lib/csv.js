// Reads a table from src/data. Every cell comes back as trimmed text ('' when empty).
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';

export function readTable(file) {
  const text = fs.readFileSync(path.join(process.cwd(), 'src', 'data', file), 'utf-8');
  const [header, ...rows] = parse(text, { bom: true, skip_empty_lines: true, relax_column_count: true });
  return rows.map((row) => Object.fromEntries(header.map((name, i) => [name.trim(), (row[i] || '').trim()])));
}
