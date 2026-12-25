/** Opens web links in a new tab; leaves mailto and in-page links alone. */
export const externalLink = (href: string) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
