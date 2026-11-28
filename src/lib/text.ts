/** Trim a string to at most `max` words, appending an ellipsis when cut. */
export function truncateWords(text: string, max = 40): string {
  const words = text.trim().split(/\s+/);
  if (words.length <= max) return text.trim();
  return words.slice(0, max).join(' ').replace(/[,;:.!?]+$/, '') + '…';
}

/** Initials for avatar fallbacks: "Rebecca L." -> "RL" */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .filter((c) => c && /[A-Za-z]/.test(c))
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
