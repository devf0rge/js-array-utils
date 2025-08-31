
const { removeDuplicates, findMax } = require("./index");

describe("Array Utilities", () => {
  test("removes duplicates correctly", () => {
    expect(removeDuplicates([1, 2, 2, 3, 3, 4])).toEqual([1, 2, 3, 4]);
  });

  test("returns max value from array", () => {
    expect(findMax([1, 5, 10, 3])).toBe(10);
  });

  test("returns null for empty array", () => {
    expect(findMax([])).toBeNull();
  });
});
