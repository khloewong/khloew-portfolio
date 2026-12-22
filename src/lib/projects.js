// Reads src/data/projects.csv and turns each row into a tidy object.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';
import cfg from '../../site.config.mjs';
import { areas } from './categories.js';
import { UI } from '../i18n/ui.js';

const split = (v) => (v || '').split(';').map((s) => s.trim()).filter(Boolean);
const splitThemes = (v) => (v || '').split(/[;,]/).map((s) => s.trim()).filter(Boolean);
const hasCJK = (s) => /[\u3400-\u9fff]/.test(s || '');
const imagePath = (file) => {
  if (!file) return '';
  const imagesDir = path.join(process.cwd(), 'public', 'images');
  const candidates = [file, `thumbnails/${file}`];
  return candidates.find((candidate) => fs.existsSync(path.join(imagesDir, candidate))) || '';
};

export const areaByName = (name) => areas.find((a) => a.name === name);

export function loadProjects() {
  const file = path.join(process.cwd(), 'src', 'data', 'projects.csv');
  const text = fs.readFileSync(file, 'utf-8').replace(/^\uFEFF/, '');
  const records = parse(text, { columns: true, skip_empty_lines: true, relax_column_count: true });
  const g = (r, k) => (r[k] || '').trim();

  return records
    .filter((r) => g(r, 'Project name'))
    .map((r) => {
      const area = areaByName(g(r, 'Project area'));
      const fmt = area?.formats.find((f) => f.value === g(r, 'Format')) || null;
      const name = g(r, 'Project name');
      const year = parseInt(g(r, 'Year'), 10) || null;
      const thumb = g(r, 'Thumbnail file');
      const best = g(r, 'Best work') || g(r, 'Featured'); // "Featured" is the old column name
      return {
        id: g(r, 'ID'),
        slug: g(r, 'Slug'),
        name,
        nameLang: hasCJK(name) ? 'zh' : 'en',
        nameAlt: g(r, 'Title in other language'),
        description: g(r, 'Brief Description') || g(r, 'Brief description'),
        descriptionAlt: g(r, 'Description in other language'),
        areaName: area ? area.name : '',
        areaSlug: area ? area.slug : '',
        format: fmt ? fmt.value : '',
        formatSlug: fmt ? fmt.slug : 'other',
        themes: splitThemes(r['Themes (; separated)']),
        languages: split(r['Language']),
        year,
        affiliation: g(r, 'Affiliation'),
        role: g(r, 'Role / designation'),
        link: g(r, 'Link URL'),
        linkAlt: g(r, 'Link URL (other language)'),
        archive: g(r, 'Archive URL'),
        report: g(r, 'Report or PDF (file or URL)'),
        video: g(r, 'Video embed URL'),
        thumb: imagePath(thumb),
        gallery: split(r['Gallery images (; separated)']).map(imagePath).filter(Boolean),
        featured: parseInt(best, 10) || (/^(yes|y|x|✓|✔)$/i.test(best) ? 999 : 0),
        impacts: g(r, 'Key impacts'),
        credits: g(r, 'Credits and recognition'),
        status: g(r, 'Status'),
      };
    })
    .filter((p) => p.status === 'Published' || (cfg.includeDrafts && p.status === 'Draft'))
    .sort((a, b) => (b.year || 0) - (a.year || 0) || a.id.localeCompare(b.id));
}

// Title and description in the visitor's language. Original text is used unless you supplied a translation.
export function titleFor(p, lang) {
  if (p.nameLang !== lang && p.nameAlt) return { text: p.nameAlt, original: p.name, lang };
  return { text: p.name, original: '', lang: p.nameLang };
}

// Home page selection: rows marked in the Best work column. Numbers set the order; "Yes" goes after them, newest first.
export const featuredProjects = (projects) => projects.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);

// Role in the visitor's language. Roles without a translation in ui.js stay as typed.
export const roleFor = (p, lang) => UI[lang].roles[p.role] || p.role;

export const label = (obj, lang) => obj[lang] || obj.en;

// Groupings used by the area pages. Empty groups are dropped unless showEmptySections is true.
export function groupByFormat(area, projects, lang) {
  const groups = area.formats.map((f) => ({
    id: f.slug, title: f[lang] || f.en, items: projects.filter((p) => p.format === f.value),
  }));
  const rest = projects.filter((p) => !area.formats.some((f) => f.value === p.format));
  if (rest.length) groups.push({ id: 'other', title: UI[lang].other, items: rest });
  return groups.filter((g) => g.items.length || cfg.showEmptySections);
}
export function groupByYear(projects, lang) {
  const years = [...new Set(projects.map((p) => p.year))].sort((a, b) => (b || 0) - (a || 0));
  return years.map((y) => ({ id: `y${y || 'none'}`, title: y ? String(y) : UI[lang].undated, items: projects.filter((p) => p.year === y) }));
}

// A project with several themes appears under each of them. Biggest theme first, "Other" last.
export function groupByTheme(projects, lang) {
  const names = [...new Set(projects.flatMap((p) => p.themes))];
  const groups = names.map((n) => ({
    id: `theme-${n.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, title: UI[lang].themes[n] || n, items: projects.filter((p) => p.themes.includes(n)),
  })).sort((a, b) => b.items.length - a.items.length || a.title.localeCompare(b.title));
  const rest = projects.filter((p) => !p.themes.length);
  if (rest.length) groups.push({ id: 'theme-other', title: UI[lang].other, items: rest });
  return groups;
}

export function groupByLanguage(projects, lang) {
  const languages = Object.keys(UI[lang].languages);
  const groups = languages.map((language) => ({
    id: `language-${language.toLowerCase()}`,
    title: UI[lang].languages[language],
    items: projects.filter((p) => p.languages.includes(language)),
  })).filter((group) => group.items.length);
  const other = projects.filter((p) => !p.languages.some((language) => languages.includes(language)));
  if (other.length) groups.push({ id: 'language-other', title: UI[lang].other, items: other });
  return groups;
}

export function groupByOutlet(projects, lang) {
  const names = [...new Set(projects.map((p) => p.affiliation || ''))];
  const groups = names.map((n, i) => ({ id: `outlet-${i}`, title: n || UI[lang].other, items: projects.filter((p) => (p.affiliation || '') === n) }));
  return groups.sort((a, b) => (a.title === UI[lang].other) - (b.title === UI[lang].other) || b.items.length - a.items.length || a.title.localeCompare(b.title));
}
