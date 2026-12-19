export function capitalize(text = '') {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function initials(name = '') {
  const parts = name.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function hueFor(seed) {
  const text = String(seed);
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 360;
  }
  return hash;
}

export function wordCount(text = '') {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function paragraphs(text = '') {
  return text.split('\n').map((line) => line.trim()).filter(Boolean);
}

export function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
