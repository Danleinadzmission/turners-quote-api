# API 3: Quote

Part of the Turners Car Insurance project (Mission 2, TDD). Takes a car value and a driver risk rating and returns the suggested monthly and yearly insurance premium.

Built by Daniel with Test-Driven Development: the test case table and unit tests were written first, then the code.

## Endpoint

`POST /quote`

Runs on port **3003** by default (`http://localhost:3003/quote`).

### Request

JSON body with two numbers:

| Field         | Type   | Rules                                        |
| ------------- | ------ | -------------------------------------------- |
| `car_value`   | number | Must be a number, not negative               |
| `risk_rating` | number | Must be a number from 1 to 5 (5 = high risk) |

```json
{ "car_value": 10000, "risk_rating": 3 }
```

### Successful response (200)

```json
{ "yearly_premium": 300, "monthly_premium": 25 }
```

### Error response (400)

Returned for any invalid input (rating outside 1 to 5, negative car value, wrong data type, missing field, malformed JSON):

```json
{ "error": "there is an error" }
```

## Business rules

- `yearly_premium = car_value x risk_rating / 100`
- `monthly_premium = yearly_premium / 12`

Example: car value 6614 and rating 5 gives a yearly premium of 330.7 and a monthly premium of about 27.56.

## Project files

| File            | Purpose                                                |
| --------------- | ------------------------------------------------------ |
| `quote.js`      | `calculateQuote()`: validation and the premium formula |
| `app.js`        | Express app and the `POST /quote` route                |
| `server.js`     | Starts the server                                      |
| `quote.test.js` | Jest and Supertest tests                               |
| `package.json`  | Dependencies and scripts                               |

The project uses CommonJS (`require` and `module.exports`).

## Run it

From inside the `API-3` folder:

```
npm install
npm start
```

Then send a POST request to `http://localhost:3003/quote` with Postman, or with curl:

```
curl -X POST http://localhost:3003/quote \
  -H "Content-Type: application/json" \
  -d '{"car_value": 10000, "risk_rating": 3}'
```

## Run the tests

```
npm test
```

The tests cover the normal case, both ends of the rating range, ratings outside the range, a negative car value, wrong data types, and malformed JSON.

## Test cases

| #   | Input (car_value, risk_rating) | Expected output                   | Description                     |
| --- | ------------------------------ | --------------------------------- | ------------------------------- |
| 1   | 10000, 3                       | yearly 300, monthly 25            | Sunny day scenario              |
| 2   | 6000, 1                        | yearly 60, monthly 5              | Lowest valid rating (boundary)  |
| 3   | 12000, 5                       | yearly 600, monthly 50            | Highest valid rating (boundary) |
| 4   | 6614, 5                        | yearly 330.7, monthly about 27.56 | Example from the spec           |
| 5   | 10000, 0                       | error                             | Rating just below range         |
| 6   | 10000, 6                       | error                             | Rating just above range         |
| 7   | -500, 3                        | error                             | Negative car value              |
| 8   | "six thousand", 3              | error                             | Wrong data type for car value   |
| 9   | 10000, "high"                  | error                             | Wrong data type for rating      |
| 10  | 10000 (no rating)              | error                             | Missing field                   |
| 11  | 0, 3                           | pending                           | Zero car value                  |
| 12  | 10000, 3.5                     | pending                           | Decimal rating                  |

## Open questions

These are waiting on the trainer, so they are not decided or tested yet:

- **Rounding:** the spec's example shows a yearly premium of 330 for 6614 x 5 / 100, but the exact result is 330.7. How should premiums be rounded?
- **Zero car value (case 11):** valid or an error? It currently returns 200 with zero premiums.
- **Decimal risk rating (case 12):** valid or an error? It currently accepts 3.5.
