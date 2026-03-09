import { getCardAccent } from "./getCardAccent";

test("returns a stable accent for the same card id", () => {
  expect(getCardAccent("card-1")).toBe(getCardAccent("card-1"));
});

test("returns different accents for different card ids", () => {
  expect(getCardAccent("card-1")).not.toBe(getCardAccent("card-2"));
});
