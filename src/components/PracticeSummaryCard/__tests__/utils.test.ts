import { describe, expect, it } from "vitest";

import { getRecommendations, getStatusFromConversion, normalizeTrend } from "../utils";
import type { PracticeSummary } from "../types";

const basePractice: PracticeSummary = {
  id: "alpha-1",
  name: "Alpha Health",
  city: "Austin",
  country: "USA",
  newPatientsThisMonth: 40,
  appointmentRequests: 100,
  conversionRate: 15,
  monthlyTrend: [12, 18, 22, 15, 16, 19],
  showRate: 82,
};

describe("getStatusFromConversion", () => {
  it("returns High Performer for conversion >= 20", () => {
    expect(getStatusFromConversion(20)).toEqual({ label: "High Performer", tone: "high" });
    expect(getStatusFromConversion(25)).toEqual({ label: "High Performer", tone: "high" });
  });

  it("returns At Risk for conversion below 10", () => {
    expect(getStatusFromConversion(0)).toEqual({ label: "At Risk", tone: "risk" });
    expect(getStatusFromConversion(9.9)).toEqual({ label: "At Risk", tone: "risk" });
  });

  it("returns Stable for conversion between 10 and 19.9", () => {
    expect(getStatusFromConversion(10)).toEqual({ label: "Stable", tone: "stable" });
    expect(getStatusFromConversion(19.9)).toEqual({ label: "Stable", tone: "stable" });
  });
});

describe("normalizeTrend", () => {
  it("pads to exactly 6 entries when shorter", () => {
    const { normalized, heights, maxValue } = normalizeTrend([10, 20, 30, 40]);
    expect(normalized).toEqual([10, 20, 30, 40, 0, 0]);
    expect(heights).toHaveLength(6);
    expect(maxValue).toBeGreaterThan(0);
    expect(heights.every((height) => height >= 6)).toBe(true);
  });

  it("slices to exactly 6 entries when longer", () => {
    const { normalized, heights } = normalizeTrend([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(normalized).toEqual([1, 2, 3, 4, 5, 6]);
    expect(heights).toHaveLength(6);
  });

  it("handles all zeros via the maxValue = 0 path", () => {
    const { normalized, heights, maxValue } = normalizeTrend([0, 0, 0]);
    expect(normalized).toEqual([0, 0, 0, 0, 0, 0]);
    expect(maxValue).toBe(0);
    expect(heights).toEqual([8, 8, 8, 8, 8, 8]);
  });
});

describe("getRecommendations", () => {
  it("always returns exactly two recommendations", () => {
    const recs = getRecommendations(basePractice);
    expect(recs).toHaveLength(2);
  });

  it("does not return duplicates for the same practice", () => {
    const recs = getRecommendations(basePractice);
    expect(new Set(recs).size).toBe(2);
  });

  it("is deterministic for the same practice id", () => {
    const recsA = getRecommendations(basePractice);
    const recsB = getRecommendations({
      ...basePractice,
      monthlyTrend: [...basePractice.monthlyTrend],
    });

    expect(recsA).toEqual(recsB);
  });

  it("returns a conversion-focused recommendation for low conversion rates", () => {
    const conversionLibrary = [
      "Improve conversion by tightening follow-ups and reducing friction in the booking flow.",
      "Add a ‘call back in 5 minutes’ option to capture high-intent leads faster.",
    ];

    const recs = getRecommendations({
      ...basePractice,
      id: "low-conv",
      conversionRate: 5,
    });

    expect(recs.some((rec) => conversionLibrary.includes(rec))).toBe(true);
  });
});
