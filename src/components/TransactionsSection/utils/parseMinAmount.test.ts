import { parseMinAmount } from "./parseMinAmount";

test("should return null for empty and whitespace-only values", () => {
  expect(parseMinAmount("")).toBeNull();
  expect(parseMinAmount("   ")).toBeNull();
});

test("should parse numeric strings to numbers", () => {
  expect(parseMinAmount("100")).toBe(100);
  expect(parseMinAmount(" 42.5 ")).toBe(42.5);
  expect(parseMinAmount("-10")).toBe(-10);
});

test("should return null for invalid numeric values", () => {
  expect(parseMinAmount("abc")).toBeNull();
  expect(parseMinAmount("Infinity")).toBeNull();
  expect(parseMinAmount("NaN")).toBeNull();
});
