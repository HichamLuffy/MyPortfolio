/** Turns a normal Figma share URL into the URL Figma expects inside an iframe. */
export function toFigmaEmbedUrl(url: string): string {
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
}
