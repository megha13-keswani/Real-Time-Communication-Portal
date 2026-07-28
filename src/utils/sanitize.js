export function sanitizeText(raw) {
  return raw
    .replace(/</g, "‹")
    .replace(/>/g, "›")
    .replace(/`/g, "'")
    .trim();
}