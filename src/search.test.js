import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { filterRowsBySearch, tokenizeSearchQuery } from "./search.js";

const cards = [
  {
    displayName: "KUTS",
    name: "KUTS — Kuching Urban Transportation System",
    sectorName: "Transport",
    summary: "An urban transit system with a planned hydrogen plant relocation at Rembus.",
    lead: "Sarawak Metro Sdn Bhd",
    value: "RM6 billion",
    milestones: [{ text: "ART trial operations begin" }],
    sources: [{ label: "Sarawak Metro — ART trial operations" }],
  },
  {
    displayName: "Baleh Hydroelectric Project",
    name: "Baleh Hydroelectric Project",
    sectorName: "Renewable Energy",
    summary: "A large hydropower project on the Baleh river.",
    lead: "Sarawak Energy Berhad",
    value: "RM8 billion",
    milestones: [{ text: "First generating unit targeted for 2027" }],
    sources: [{ label: "Sarawak Energy — Baleh construction progress" }],
  },
  {
    displayName: "Sarawak Cancer Centre",
    name: "Sarawak Cancer Centre",
    sectorName: "Social Services",
    summary: "A specialist cancer centre planned in Kota Samarahan.",
    lead: "JKR / Sarawak Government",
    value: "RM1.52 billion",
    milestones: [{ text: "Letter of award is issued" }],
    sources: [{ label: "UKAS — Sarawak Cancer Centre allocation" }],
  },
];

describe("tracker search tokens", () => {
  it("normalizes whitespace and lowercases tokens", () => {
    assert.deepEqual(tokenizeSearchQuery("  KUTS   hydrogen "), ["kuts", "hydrogen"]);
  });

  it("returns every card when the query is empty", () => {
    assert.equal(filterRowsBySearch(cards, "   ").length, 3);
  });

  it("still matches a single token in one field", () => {
    const matches = filterRowsBySearch(cards, "cancer");
    assert.deepEqual(
      matches.map((row) => row.displayName),
      ["Sarawak Cancer Centre"]
    );
  });

  it("matches multi-word queries across different card fields", () => {
    const kutsHydrogen = filterRowsBySearch(cards, "KUTS hydrogen");
    assert.deepEqual(
      kutsHydrogen.map((row) => row.displayName),
      ["KUTS"]
    );

    const balehYear = filterRowsBySearch(cards, "Baleh 2027");
    assert.deepEqual(
      balehYear.map((row) => row.displayName),
      ["Baleh Hydroelectric Project"]
    );
  });

  it("requires every token to appear on the same card", () => {
    assert.equal(filterRowsBySearch(cards, "KUTS 2027").length, 0);
    assert.equal(filterRowsBySearch(cards, "Baleh hydrogen").length, 0);
  });
});
