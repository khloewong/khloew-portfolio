import { isWeb } from './media.js';

function reportHref(report, baseUrl) {
  if (!report) return '';
  if (isWeb(report)) return report;
  const file = report.replace(/^\/?(?:public\/)?files\//, '').replace(/^\/+/, '');
  return `${baseUrl.replace(/\/$/, '')}/files/${file}`;
}

export function projectLink(project, lang, baseUrl = import.meta.env?.BASE_URL || '/') {
  const report = reportHref(project.report, baseUrl);
  const candidates = lang === 'zh'
    ? [project.linkAlt, project.link, report, project.video, project.archive]
    : [project.link, report, project.video, project.archive];
  return candidates.map((value) => value?.trim()).find(Boolean) || '';
}
