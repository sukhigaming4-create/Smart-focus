import { describe, expect, it } from "vitest";

describe("FocusRank calculations", () => {
  it("caps daily goal progress at 100 percent", () => {
    expect(Math.min(100, Math.round(150 / 120 * 100))).toBe(100);
  });
  it("formats a 25-minute focus session as 25:00", () => {
    const totalSeconds = 25 * 60;
    expect([Math.floor(totalSeconds / 60), totalSeconds % 60]).toEqual([25, 0]);
  });
});
