import { describe, expect, it } from "vitest";
import { COLS, ROWS, frame, isLand } from "./globe";

describe("isLand", () => {
  it("knows land from sea", () => {
    expect(isLand(21, 105.8)).toBe(true); // Hanoi
    expect(isLand(-25, 134)).toBe(true); // central Australia
    expect(isLand(0, -150)).toBe(false); // Pacific
    expect(isLand(-30, 80)).toBe(false); // Indian Ocean
  });

  it("wraps longitude", () => {
    expect(isLand(21, 105.8 + 360)).toBe(isLand(21, 105.8));
    expect(isLand(21, 105.8 - 360)).toBe(isLand(21, 105.8));
  });
});

describe("frame", () => {
  it("is ROWS lines of COLS cells, with a kind per cell", () => {
    const { text, kind } = frame(0);
    expect(text).toHaveLength(ROWS);
    for (let r = 0; r < ROWS; r++) {
      expect(text[r]).toHaveLength(COLS);
      expect(kind[r]).toHaveLength(COLS);
    }
  });

  it("starts with Hanoi marked and the satellite in view at some point in an orbit", () => {
    expect(frame(0).kind.flat()).toContain("h");
    const seen = [0, 1, 2, 3, 4, 5, 6, 7].some((t) => frame(t).kind.flat().includes("x"));
    expect(seen).toBe(true);
  });

  it("moves: the Earth turns and the swath follows the satellite", () => {
    expect(frame(5).text).not.toEqual(frame(0).text);
    expect(frame(5).kind.flat()).toContain("s");
  });
});
