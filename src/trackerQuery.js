import { SECTORS } from "./trackerData.js";

export const STATUS_QUERY_VALUES = ["planning", "ongoing", "completed"];

const CATEGORY_IDS = new Set(
  SECTORS.filter((sector) => !sector.isOverview).map((sector) => sector.id)
);

function normalizeSearch(search = "") {
  const value = String(search);
  return value.startsWith("?") ? value.slice(1) : value;
}

export function parseTrackerQuery(search = "") {
  const params = new URLSearchParams(normalizeSearch(search));
  const q = params.get("q") || "";
  const statusParam = (params.get("status") || "").trim().toLowerCase();
  const status = STATUS_QUERY_VALUES.includes(statusParam) ? statusParam : "all";

  let catParam = (params.get("cat") || "").trim();
  if (catParam.startsWith("category:")) {
    catParam = catParam.slice("category:".length);
  }

  return {
    q,
    status,
    cat: CATEGORY_IDS.has(catParam) ? `category:${catParam}` : "all",
  };
}

export function getTrackerQueryFromWindow() {
  if (typeof window === "undefined") {
    return { q: "", status: "all", cat: "all" };
  }

  return parseTrackerQuery(window.location.search);
}

export function applyTrackerQueryToUrl(url, { q = "", status = "all", cat = "all" } = {}) {
  const nextUrl = url instanceof URL ? url : new URL(String(url), "https://pcds2030.com");
  const normalizedQuery = String(q).trim();

  if (normalizedQuery) {
    nextUrl.searchParams.set("q", normalizedQuery);
  } else {
    nextUrl.searchParams.delete("q");
  }

  if (STATUS_QUERY_VALUES.includes(status)) {
    nextUrl.searchParams.set("status", status);
  } else {
    nextUrl.searchParams.delete("status");
  }

  const categoryId =
    typeof cat === "string" && cat.startsWith("category:")
      ? cat.slice("category:".length)
      : cat;

  if (CATEGORY_IDS.has(categoryId)) {
    nextUrl.searchParams.set("cat", categoryId);
  } else {
    nextUrl.searchParams.delete("cat");
  }

  return nextUrl;
}

export function syncTrackerQueryToLocation(query) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const nextUrl = applyTrackerQueryToUrl(new URL(window.location.href), query);
    window.history.replaceState(window.history.state, "", nextUrl);
  } catch {
    // Search and filters remain useful when the browser does not permit URL updates.
  }
}
