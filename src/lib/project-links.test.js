import assert from 'node:assert/strict';
import test from 'node:test';
import { projectLink } from './project-links.js';

const baseUrl = '/khloew-portfolio/';

test('prefers the locale-specific published link', () => {
  const project = {
    link: 'https://example.com/en',
    linkAlt: 'https://example.com/zh',
    report: 'report.pdf',
    video: 'https://example.com/video',
    archive: 'https://example.com/archive',
  };

  assert.equal(projectLink(project, 'en', baseUrl), project.link);
  assert.equal(projectLink(project, 'zh', baseUrl), project.linkAlt);
});

test('uses the main Link URL on Chinese pages when no alternate-language link exists', () => {
  assert.equal(
    projectLink({ link: 'https://example.com/en', report: 'report.pdf' }, 'zh', baseUrl),
    'https://example.com/en',
  );
});

test('uses a report file or URL before video and archive fallbacks', () => {
  assert.equal(
    projectLink({ report: 'report.pdf', video: 'https://example.com/video' }, 'en', baseUrl),
    '/khloew-portfolio/files/report.pdf',
  );
  assert.equal(
    projectLink({ report: 'https://example.com/report.pdf', video: 'https://example.com/video' }, 'en', baseUrl),
    'https://example.com/report.pdf',
  );
});

test('falls back to video, then archive, and returns no link when both are absent', () => {
  assert.equal(
    projectLink({ video: 'https://example.com/video', archive: 'https://example.com/archive' }, 'en', baseUrl),
    'https://example.com/video',
  );
  assert.equal(
    projectLink({ archive: 'https://example.com/archive' }, 'en', baseUrl),
    'https://example.com/archive',
  );
  assert.equal(projectLink({}, 'en', baseUrl), '');
});
