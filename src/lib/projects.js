// Reads src/data/projects.csv and turns each row into a tidy object.
import fs from 'node:fs';
import path from 'node:path';
import cfg from '../../site.config.mjs';
import { areas, slugify } from './categories.js';
import { readTable } from './csv.js';
import { UI } from '../i18n/ui.js';

const split = (v) => v.split(/[;,]/).map((s) => s.trim()).filter(Boolean);
const hasCJK = (s) => /[\u3400-\u9fff]/.test(s);
const imagePath = (file) => file && [file, `thumbnails/${file}`]
  .find((candidate) => fs.existsSync(path.join(process.cwd(), 'public', 'images', candidate))) || '';

export function loadProjects() {
  return readTable('projects.csv')
    .filter((r) => r['Project name'])
    .filter((r) => r.Status === 'Published' || (cfg.includeDrafts && r.Status === 'Draft'))
    .map((r) => {
      const area = areas.find((a) => a.value === r['Project area']);
      const best = r['Best work'];
      return {
        id: r.ID,
        slug: r.Slug,
        name: r['Project name'],
        nameLang: hasCJK(r['Project name']) ? 'zh' : 'en',
        nameAlt: r['Title in other language'],
        description: r['Brief Description'],
        descriptionAlt: r['Description in other language'],
        area,
        format: area?.formats.find((f) => f.value === r.Format),
        themes: split(r['Themes (; separated)']),
        languages: split(r.Language),
        year: parseInt(r.Year, 10) || null,
        affiliation: r['Affiliation in English'],
        affiliationZh: r['Affiliation in Chinese'],
        role: r['Role / designation'],
        link: r['Link URL'],
        linkAlt: r['Link URL (other language)'],
        archive: r['Archive URL'],
        report: r['Report or PDF (file or URL)'],
        video: r['Video embed URL'],
        thumb: imagePath(r['Thumbnail file']),
        featured: parseInt(best, 10) || (/^(yes|y|x|✓|✔)$/i.test(best) ? 999 : 0),
        impacts: r['Key impacts'],
        credits: r['Credits and recognition'],
      };
    })
    .sort((a, b) => (b.year || 0) - (a.year || 0) || a.id.localeCompare(b.id));
}

// Home page selection: rows marked in the Best work column. Numbers set the order; "Yes" goes after them, newest first.
export const featuredProjects = (projects) => projects.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);

// ---------- Text in the visitor's language. Anything without a translation stays as typed. ----------
export const label = (obj, lang) => obj[lang] || obj.en;
export const roleFor = (p, lang) => UI[lang].roles[p.role] || p.role;
export const affiliationFor = (p, lang) => (lang === 'zh' ? p.affiliationZh || p.affiliation : p.affiliation || p.affiliationZh);
export const themeFor = (theme, lang) => UI[lang].themes[theme] || theme;
export const titleFor = (p, lang) => (p.nameLang !== lang && p.nameAlt ? { text: p.nameAlt, lang } : { text: p.name, lang: p.nameLang });
// "Journalist · Malaysiakini · 2021", skipping whatever is blank.
export const metaLine = (...parts) => parts.filter(Boolean).join('  ·  ');

// ---------- Groupings used by the area pages: lists of { id, title, items } ----------
const unique = (list) => [...new Set(list)];
const withOther = (groups, id, rest, lang) => (rest.length ? [...groups, { id, title: UI[lang].other, items: rest }] : groups);
const bySize = (a, b) => b.items.length - a.items.length || a.title.localeCompare(b.title);

// Empty subcategories are dropped unless showEmptySections is true.
export function groupByFormat(area, projects, lang) {
  const groups = area.formats
    .map((f) => ({ id: f.slug, title: label(f, lang), items: projects.filter((p) => p.format === f) }))
    .filter((g) => g.items.length || cfg.showEmptySections);
  return withOther(groups, 'other', projects.filter((p) => !p.format), lang);
}

export function groupByYear(projects, lang) {
  return unique(projects.map((p) => p.year))
    .sort((a, b) => (b || 0) - (a || 0))
    .map((y) => ({ id: `y${y || 'none'}`, title: y ? String(y) : UI[lang].undated, items: projects.filter((p) => p.year === y) }));
}

// A project with several themes appears under each of them. Biggest theme first, "Other" last.
export function groupByTheme(projects, lang) {
  const groups = unique(projects.flatMap((p) => p.themes))
    .map((n) => ({ id: `theme-${slugify(n)}`, title: themeFor(n, lang), items: projects.filter((p) => p.themes.includes(n)) }))
    .sort(bySize);
  return withOther(groups, 'theme-other', projects.filter((p) => !p.themes.length), lang);
}

export function groupByLanguage(projects, lang) {
  const names = UI[lang].languages;
  const groups = Object.keys(names)
    .map((n) => ({ id: `language-${slugify(n)}`, title: names[n], items: projects.filter((p) => p.languages.includes(n)) }))
    .filter((g) => g.items.length);
  return withOther(groups, 'language-other', projects.filter((p) => !p.languages.some((n) => n in names)), lang);
}

export function groupByAffiliation(projects, lang) {
  const groups = unique(projects.map((p) => affiliationFor(p, lang)).filter(Boolean))
    .map((n, i) => ({ id: `affiliation-${i}`, title: n, items: projects.filter((p) => affiliationFor(p, lang) === n) }))
    .sort(bySize);
  return withOther(groups, 'affiliation-other', projects.filter((p) => !affiliationFor(p, lang)), lang);
}
