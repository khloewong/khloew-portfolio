import assert from 'node:assert/strict';
import test from 'node:test';
import { loadProjects } from './projects.js';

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

  assert.ok(project.description.startsWith('Lynas is the world'));
});
