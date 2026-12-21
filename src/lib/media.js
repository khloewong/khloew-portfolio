// Turns a YouTube or Vimeo address into an embeddable address. Returns '' if it is neither.
export function embedUrl(u) {
  if (!u) return '';
  let m = /youtube\.com\/watch\?[^#]*v=([\w-]{6,})/.exec(u) || /youtu\.be\/([\w-]{6,})/.exec(u) || /youtube\.com\/embed\/([\w-]{6,})/.exec(u);
  if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
  m = /youtube\.com\/playlist\?[^#]*list=([\w-]+)/.exec(u);
  if (m) return `https://www.youtube-nocookie.com/embed/videoseries?list=${m[1]}`;
  m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(u);
  if (m) return `https://player.vimeo.com/video/${m[1]}`;
  return '';
}
export const isWeb = (u) => /^https?:\/\//i.test(u || '');
