// Reads src/data/categories.csv: the four areas and their subcategories (names in English and Chinese).
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';

const LAYOUTS = {
  'grouped thumbnails': 'media', 'large feature blocks': 'research', 'list with thumbnails': 'opinion', 'image gallery': 'gallery',
  media: 'media', research: 'research', opinion: 'opinion', gallery: 'gallery',
};
const slugify = (s) => s.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function load() {
  const text = fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'categories.csv'), 'utf-8').replace(/^\uFEFF/, '');
  const rows = parse(text, { columns: true, skip_empty_lines: true, relax_column_count: true });
  const g = (r, k) => (r[k] || '').trim();
  const VAL = 'Value (used in Projects tab)';
  const areas = rows
    .filter((r) => g(r, 'Level').toLowerCase() === 'area' && g(r, VAL))
    .map((r) => ({
      slug: g(r, 'URL slug') || slugify(g(r, VAL)),
      name: g(r, VAL),
      label: { en: g(r, 'English label') || g(r, VAL), zh: g(r, 'Chinese label') || g(r, 'English label') || g(r, VAL) },
      blurb: { en: g(r, 'English description'), zh: g(r, 'Chinese description') || g(r, 'English description') },
      layout: LAYOUTS[g(r, 'Page layout').toLowerCase()] || 'media',
      formats: [],
    }));
  for (const r of rows.filter((r) => g(r, 'Level').toLowerCase() === 'format' && g(r, VAL))) {
    const area = areas.find((a) => a.name === g(r, 'Belongs to area'));
    if (!area) { console.warn(`categories.csv: "${g(r, VAL)}" belongs to an unknown area "${g(r, 'Belongs to area')}"`); continue; }
    area.formats.push({
      value: g(r, VAL), slug: g(r, 'URL slug') || slugify(g(r, VAL)),
      en: g(r, 'English label') || g(r, VAL), zh: g(r, 'Chinese label') || g(r, 'English label') || g(r, VAL),
    });
  }
  return areas;
}
export const areas = load();
