import assert from 'node:assert/strict';
import test from 'node:test';
import { areas } from './categories.js';
import { loadProjects } from './projects.js';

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
