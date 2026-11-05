const { calculateQuote } = require("./quote");

test("1. sunny day: 10000, 3", () => {
  expect(calculateQuote(10000, 3)).toEqual({
    yearly_premium: 300,
    monthly_premium: 25,
  });
});

const ERROR = { error: "there is an error" };

test("2. lowest valid rating (boundary): 6000, 1", () => {
  expect(calculateQuote(6000, 1)).toEqual({
    yearly_premium: 60,
    monthly_premium: 5,
  });
});

test("5. rating just below range: 10000, 0", () => {
  expect(calculateQuote(10000, 0)).toEqual(ERROR);
});

test("7. negative car value: -500, 3", () => {
  expect(calculateQuote(-500, 3)).toEqual(ERROR);
});

test("8. wrong data type for car value", () => {
  expect(calculateQuote("six thousand", 3)).toEqual(ERROR);
});

test("12 Decimal rating:10000, 3.5", () => {
  expect(calculateQuote(10000, 3.5)).toEqual(ERROR);
});
