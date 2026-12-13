const { calculateInterest } = require("../script");

describe("Interest Rate Calculator", function () {
  it("calculates simple interest correctly", function () {
    expect(calculateInterest(1000, 5, 2)).toBe(100);
  });

  it("converts numeric string inputs and calculates correctly", function () {
    expect(calculateInterest("2000", "4", "3")).toBe(240);
  });
});
