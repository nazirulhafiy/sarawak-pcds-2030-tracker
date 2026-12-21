import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { applyTrackerQueryToUrl, parseTrackerQuery } from "./trackerQuery.js";

describe("tracker query parameters", () => {
  it("reads search, status, and category from the query string", () => {
    assert.deepEqual(parseTrackerQuery("?q=KUTS%20hydrogen&status=ongoing&cat=transport"), {
      q: "KUTS hydrogen",
      status: "ongoing",
      cat: "category:transport",
    });
  });

  it("falls back to the default all filters for unknown values", () => {
    assert.deepEqual(parseTrackerQuery("?status=unknown&cat=not-a-sector"), {
      q: "",
      status: "all",
      cat: "all",
    });
  });

  it("omits default status and category values when writing the URL", () => {
    const next = applyTrackerQueryToUrl("https://pcds2030.com/?internal=1&status=planning&cat=agriculture", {
      q: "",
      status: "all",
      cat: "all",
    });

    assert.equal(next.searchParams.get("internal"), "1");
    assert.equal(next.searchParams.get("q"), null);
    assert.equal(next.searchParams.get("status"), null);
    assert.equal(next.searchParams.get("cat"), null);
  });
});
