// Shared by the English and Chinese page files: which pages exist.
import { areas } from './categories.js';
import { loadProjects, areaByName } from './projects.js';

export const areaPaths = () => areas.map((a) => ({ params: { area: a.slug }, props: { area: a } }));

export async function projectPaths() {
  const projects = loadProjects();
  const articles = import.meta.glob('../articles/*.md', { eager: true });
  const bySlug = {};
  for (const [file, mod] of Object.entries(articles)) bySlug[file.split('/').pop().replace(/\.md$/, '')] = mod;
  return projects.map((p) => {
    const related = projects
      .filter((o) => o.slug !== p.slug && o.areaName === p.areaName && o.themes.some((t) => p.themes.includes(t)))
      .slice(0, 3);
    const mod = bySlug[p.slug];
    return { params: { slug: p.slug }, props: { p, related, Body: mod ? mod.Content : null } };
  });
}
