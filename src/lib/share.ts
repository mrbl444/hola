export function shareOnTwitter(text: string, url: string): void {
  const t = encodeURIComponent(`"${text.slice(0, 200)}..." — ${url}`);
  window.open(`https://twitter.com/intent/tweet?text=${t}`, '_blank', 'noopener');
}

export function shareOnFacebook(url: string): void {
  const u = encodeURIComponent(url);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${u}`, '_blank', 'noopener');
}

export function shareOnWhatsApp(text: string, url: string): void {
  const msg = encodeURIComponent(`"${text.slice(0, 300)}..."\n\n${url}`);
  window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener');
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
