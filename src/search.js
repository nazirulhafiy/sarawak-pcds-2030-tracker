/**
 * Tracker card search. Each query token must appear in at least one public
 * field on the same card, so multi-word searches can span name, summary,
 * milestones, and other displayed text.
 */

export function getSearchableProjectFields(row) {
  return [
    row.displayName,
    row.name,
    row.sectorName,
    row.summary,
    row.lead,
    row.value,
    ...(row.milestones || []).map((milestone) => milestone.text),
    ...(row.sources || []).map((source) => source.label),
  ].filter(Boolean);
}

export function tokenizeSearchQuery(query) {
  return String(query || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase()
    .split(" ")
    .filter(Boolean);
}

export function filterRowsBySearch(rows, query) {
  const tokens = tokenizeSearchQuery(query);

  if (tokens.length === 0) {
    return rows;
  }

  return rows.filter((row) => {
    const haystack = getSearchableProjectFields(row)
      .map((field) => field.toLocaleLowerCase())
      .join("\n");

    return tokens.every((token) => haystack.includes(token));
  });
}
