import { describe, expect, it } from "vitest";
import { COLS, ROWS, frame, isIce, isLand, isVietnam } from "./globe";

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

describe("isIce", () => {
  it("covers Greenland and Antarctica, not Iceland or the tropics", () => {
    expect(isIce(72, -40)).toBe(true); // Greenland
    expect(isIce(-80, 0)).toBe(true); // Antarctica
    expect(isIce(65, -19)).toBe(false); // Iceland
    expect(isIce(21, 105.8)).toBe(false); // Hanoi
    expect(isIce(72, -40 + 720)).toBe(true); // wraps longitude
  });
});

describe("isVietnam", () => {
  it("covers Vietnam and its archipelagos, not its neighbours", () => {
    expect(isVietnam(21.03, 105.85)).toBe(true); // Hanoi
    expect(isVietnam(10.8, 106.7)).toBe(true); // Ho Chi Minh City
    expect(isVietnam(16.5, 112)).toBe(true); // Hoàng Sa
    expect(isVietnam(10, 114)).toBe(true); // Trường Sa
    expect(isVietnam(17.97, 102.6)).toBe(false); // Vientiane
    expect(isVietnam(11.56, 104.92)).toBe(false); // Phnom Penh
    expect(isVietnam(19.2, 109.7)).toBe(false); // Hainan
    expect(isVietnam(21.03, 105.85 + 360)).toBe(true); // wraps longitude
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

  it("softens coasts: cells partly over land get a lighter land glyph", () => {
    const { text, kind } = frame(0);
    const land = text.flatMap((row, r) => [...row].filter((_, c) => kind[r][c] === "l"));
    expect(land).toContain("@");
    expect(land.some((ch) => ch !== "@")).toBe(true);
  });

  it("colours Vietnam", () => {
    expect(frame(0).kind.flat()).toContain("v");
  });

  it("moves: the Earth turns and the swath follows the satellite", () => {
    expect(frame(5).text).not.toEqual(frame(0).text);
    expect(frame(5).kind.flat()).toContain("s");
  });
});
