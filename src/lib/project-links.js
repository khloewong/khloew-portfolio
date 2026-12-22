// The address a project opens: published link first, then report, video and archived copy.
function reportHref(report, baseUrl) {
  if (!report || /^https?:\/\//i.test(report)) return report;
  const file = report.replace(/^\/?(?:public\/)?files\//, '').replace(/^\/+/, '');
  return `${baseUrl.replace(/\/$/, '')}/files/${file}`;
}

export function projectLink(p, lang, baseUrl = import.meta.env?.BASE_URL || '/') {
  return (lang === 'zh' && p.linkAlt) || p.link || reportHref(p.report, baseUrl) || p.video || p.archive || '';
}
