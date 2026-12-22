// Reads src/data/categories.csv: the project areas and their subcategories (names in English and Chinese).
import { readTable } from './csv.js';

const LAYOUTS = {
  'grouped thumbnails': 'media',
  'large feature blocks': 'research',
  'list with thumbnails': 'opinion',
  'image gallery': 'gallery',
  'article list': 'articles',
};
const VALUE = 'Value (used in Projects tab)';
const REQUIRED = ['Level', 'Belongs to area', VALUE, 'URL slug', 'English label', 'Chinese label', 'English description', 'Chinese description', 'Page layout'];

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// What areas and subcategories have in common. Blank cells fall back to the English label, then the value.
const named = (r) => {
  const en = r['English label'] || r[VALUE];
  return { value: r[VALUE], slug: r['URL slug'] || slugify(r[VALUE]), en, zh: r['Chinese label'] || en };
};

function load() {
  const rows = readTable('categories.csv');
  const missing = REQUIRED.filter((column) => !(column in (rows[0] || {})));
  if (missing.length) throw new Error(`categories.csv is missing required columns: ${missing.join(', ')}`);
  const ofLevel = (level) => rows.filter((r) => r.Level.toLowerCase() === level && r[VALUE]);

  const areas = ofLevel('area').map((r, i) => ({
    ...named(r),
    number: i + 1, // position in the menu; sets the title colour (.area-1, .area-2 ... in theme.css)
    blurb: { en: r['English description'], zh: r['Chinese description'] || r['English description'] },
    layout: LAYOUTS[r['Page layout'].toLowerCase()] || 'media',
    formats: [],
  }));
  if (!areas.length) throw new Error(`categories.csv must contain at least one "Area" row with a "${VALUE}" value.`);

  for (const r of ofLevel('format')) {
    const area = areas.find((a) => a.value === r['Belongs to area']);
    if (area) area.formats.push(named(r));
    else console.warn(`categories.csv: "${r[VALUE]}" belongs to an unknown area "${r['Belongs to area']}"`);
  }
  return areas;
}
export const areas = load();
