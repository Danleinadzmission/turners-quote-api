const { calculateQuote } = require("./quote");
const request = require("supertest");
const app = require("./app");

//error cases below are tested with ERROR constant
test("malformed JSON returns the error shape", async () => {
  const res = await request(app)
    .post("/quote")
    .set("Content-Type", "application/json")
    .send('{ "car_value": 10000, "risk_rating": 3 } { "extra": 1 }');
  expect(res.status).toBe(400);
  expect(res.body).toEqual({ error: "there is an error" });
});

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
