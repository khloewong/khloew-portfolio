// Checks the two data tables and the groupings. No test depends on a particular project or number of
// projects, so updating the spreadsheet does not break them; mistakes in it do.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { areas } from './categories.js';
import { readTable } from './csv.js';
import { affiliationFor, groupByFormat, groupByLanguage, groupByAffiliation, groupByTheme, groupByYear, loadProjects } from './projects.js';

const rows = readTable('projects.csv').filter((r) => r['Project name']);
const projects = loadProjects();

test('every area and subcategory has a value, an address and both labels', () => {
  for (const item of areas.flatMap((area) => [area, ...area.formats])) {
    assert.ok(item.value && item.slug && item.en && item.zh, JSON.stringify(item));
  }
});

test('projects.csv has the columns the site reads', () => {
  for (const column of ['ID', 'Slug', 'Project name', 'Title in other language', 'Year', 'Project area', 'Format',
    'Themes (; separated)', 'Brief Description', 'Description in other language', 'Language', 'Affiliation in English', 'Affiliation in Chinese', 'Role / designation',
    'Link URL', 'Link URL (other language)', 'Archive URL', 'Report or PDF (file or URL)', 'Video embed URL', 'Thumbnail file',
    'Key impacts', 'Credits and recognition', 'Status', 'Best work']) {
    assert.ok(column in rows[0], `projects.csv is missing the column "${column}"`);
  }
});

test('every published row is loaded', () => {
  assert.ok(projects.length >= rows.filter((r) => r.Status === 'Published').length);
});

test('every project belongs to an area and subcategory listed in categories.csv', () => {
  assert.deepEqual(projects.filter((p) => !p.area || !p.format).map((p) => p.name), []);
});

test('every thumbnail named in projects.csv exists', () => {
  const images = path.join(process.cwd(), 'public', 'images');
  const missing = rows.map((r) => r['Thumbnail file']).filter(Boolean)
    .filter((file) => ![file, `thumbnails/${file}`].some((f) => fs.existsSync(path.join(images, f))));
  assert.deepEqual(missing, []);
});

test('each grouping shows every project of an area, without repeating a heading', () => {
  for (const area of areas) {
    const items = projects.filter((p) => p.area === area);
    for (const groups of [groupByFormat(area, items, 'en'), groupByTheme(items, 'en'), groupByYear(items, 'en'), groupByLanguage(items, 'en'), groupByAffiliation(items, 'en')]) {
      assert.equal(new Set(groups.flatMap((g) => g.items)).size, items.length);
      assert.equal(new Set(groups.map((g) => g.id)).size, groups.length);
    }
  }
});

test('groups bilingual projects under each of their languages', () => {
  const groups = groupByLanguage([
    { id: 'bilingual', languages: ['English', 'Chinese'] },
    { id: 'english-only', languages: ['English'] },
    { id: 'unspecified', languages: [] },
  ], 'en');

  assert.deepEqual(
    groups.map((group) => [group.title, group.items.map((project) => project.id)]),
    [
      ['English', ['bilingual', 'english-only']],
      ['Chinese', ['bilingual']],
      ['Other', ['unspecified']],
    ],
  );
});

test('affiliations follow the page language and fall back to the other one', () => {
  const p = { affiliation: 'Malaysiakini', affiliationZh: '當今大馬' };
  assert.equal(affiliationFor(p, 'en'), 'Malaysiakini');
  assert.equal(affiliationFor(p, 'zh'), '當今大馬');
  assert.equal(affiliationFor({ affiliation: 'TaiwanPlus', affiliationZh: '' }, 'zh'), 'TaiwanPlus');
  assert.deepEqual(projects.filter((x) => !affiliationFor(x, 'en') || !affiliationFor(x, 'zh')).map((x) => x.name), []);
});
