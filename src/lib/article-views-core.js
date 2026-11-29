const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidArticleSlug(value) {
  return typeof value === "string" && value.length <= 120 && SLUG_PATTERN.test(value);
}

export function isValidViewEventId(value) {
  return typeof value === "string" && UUID_PATTERN.test(value);
}

export function formatViewCount(value) {
  if (value === null || value === undefined) return "—";
  const count = Number(value);
  return Number.isFinite(count) && count >= 0
    ? Math.floor(count).toLocaleString("en-US")
    : "—";
}
