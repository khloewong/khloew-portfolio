import assert from 'node:assert/strict';
import test from 'node:test';
import { areas } from './categories.js';
import { groupByLanguage, loadProjects } from './projects.js';

test('category definitions match the current project areas', () => {
  assert.deepEqual(
    areas.map((area) => area.name),
    ['Articles & Features', 'Video Production', 'Visual Storytelling', 'Research & Analytics', 'Public Sharing'],
  );
});

test('loads published Research & Analytics projects into their configured formats', () => {
  const research = loadProjects().filter((project) => project.areaName === 'Research & Analytics');

  assert.deepEqual(
    research.map((project) => [project.id, project.format]).sort(([a], [b]) => a.localeCompare(b)),
    [
      ['049', 'Data-driven Research Report'],
      ['050', 'Thesis'],
    ],
  );
});

test('reads the current Brief Description CSV header', () => {
  const project = loadProjects().find((item) => item.id === '022');

  assert.ok(project.description.startsWith('An investigation into Lynas'));
});

test('loads every published project, including records without slugs', () => {
  const projects = loadProjects();

  assert.equal(projects.length, 60);
  assert.ok(projects.every((project) => project.status === 'Published'));
  assert.ok(projects.every((project) => project.areaName));
  assert.ok(projects.some((project) => project.id === '058' && !project.slug));
});

test('loads all Public Sharing records without slugs', () => {
  const publicSharing = loadProjects().filter((project) => project.areaName === 'Public Sharing');

  assert.deepEqual(
    publicSharing.map((project) => project.id).sort(),
    ['0', '053', '054', '055', '056', '057', '058', '059'],
  );
});

test('resolves thumbnail filenames from the thumbnails directory', () => {
  const tattoo = loadProjects().find((project) => project.id === '001');

  assert.equal(tattoo.thumb, 'thumbnails/the-tattoo-man.jpg');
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
