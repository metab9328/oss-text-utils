export function normalizeWhitespace(text) {
  return String(text).trim().replace(/\s+/g, " ");
}

export function wordCount(text) {
  const normalized = normalizeWhitespace(text);
  return normalized ? normalized.split(" ").length : 0;
}

export function sentenceCount(text) {
  const normalized = normalizeWhitespace(text);
  if (!normalized) {
    return 0;
  }

  const matches = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  return matches ? matches.length : 0;
}

export function uniqueWordCount(text) {
  const normalized = normalizeWhitespace(text).toLowerCase();
  if (!normalized) {
    return 0;
  }

  const words = normalized
    .split(" ")
    .map((word) => word.replace(/[^a-z0-9]/g, ""))
    .filter(Boolean);

  return new Set(words).size;
}

export function toSlug(text) {
  const cleaned = String(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  return cleaned;
}
