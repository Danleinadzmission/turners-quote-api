# Turners Car Value API

A small Express API built test-first for the Turners TDD mission. Send it a car's model and year, and it returns a calculated car value.

Built with Node.js and Express. Tested with Jest and Supertest.

## The TDD approach

This project follows the red, green, refactor cycle:

1. **Plan.** The expected behaviour was written as a table of test cases before the code, covering normal use, a boundary and invalid input.
2. **Red.** Each test case became a Jest test, which failed until the feature existed.
3. **Green.** Code was written to make each test pass.
4. **Refactor.** The code was tidied up, with the tests confirming that nothing broke.

There are 9 test cases: 5 that return a value and 4 that return an error. The full table, with the working for each expected result, is in [test-cases.md](test-cases.md). [test-cases.pdf](test-cases.pdf) is a printable copy.

## How the car value is calculated

Each letter in the model is worth its position in the alphabet (A=1, B=2 ... Z=26). Upper and lower case count the same, and spaces, digits and symbols are ignored.

```text
car_value = (sum of letter positions × 100) + year
```

For example, a Civic from 2014:

```text
C(3) + I(9) + V(22) + I(9) + C(3) = 46
46 × 100 + 2014 = 6614
```

A model with no letters, such as "911", has a letter total of 0, so its value is the year.

## API

### `POST /api/car-value`

Request body:

| Field | Type | Rules |
| --- | --- | --- |
| `model` | string | Required. Cannot be empty or only spaces. |
| `year` | integer | Required. Must be a whole number, 0 or more. |

Responses:

| Status | When | Body |
| --- | --- | --- |
| 200 | The model and year are valid | `{ "car_value": 6614 }` |
| 400 | The model or year is missing or invalid | `{ "error": "there is an error" }` |

### `GET /`

Returns `Car Value API is running`, which confirms the server is up.

## Getting started

Install the dependencies and start the server:

```bash
npm install
npm start
```

The API runs on `http://localhost:4000`. To use a different port, set the `PORT` environment variable.

With the server running, send a request from a second terminal:

```bash
curl -X POST http://localhost:4000/api/car-value -H "Content-Type: application/json" -d '{"model":"Civic","year":2014}'
```

The response is:

```json
{"car_value":6614}
```

## Running the tests

```bash
npm test
```

The server does not need to be running. Supertest sends requests straight to the Express app in `app.js`.

## Linting

```bash
npm run lint
```

A pre-commit hook also checks code before each commit. Husky runs lint-staged, which runs `eslint --fix` on the staged JavaScript files.

## Project structure

| File | Purpose |
| --- | --- |
| `carValue.js` | Validates the input and calculates the car value |
| `app.js` | Express app and routes |
| `server.js` | Starts the server |
| `carValue.test.js` | Jest and Supertest tests |
| `test-cases.md` | Test case table and working |
| `test-cases.pdf` | Printable copy of the test cases |
| `eslint.config.mjs` | ESLint rules |
| `.lintstagedrc.json` | Commands lint-staged runs on staged files |
| `.husky/pre-commit` | Git pre-commit hook |
