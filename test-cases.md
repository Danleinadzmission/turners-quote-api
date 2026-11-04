# Car Value API — Test Cases

Endpoint: POST /api/car-value

| # | Input (JSON body) | Expected output | Status | Description |
|---|---|---|---|---|
| 1 | { "model": "Civic", "year": 2020 } | { "car_value": 6620 } | 200 | Sunny day |
| 2 | { "model": "Civic", "year": 2014 } | { "car_value": 6614 } | 200 | Sunny day, the brief's example |
| 3 | { "model": "911", "year": 2020 } | { "car_value": 2020 } | 200 | Numbers only is OK |
| 4 | { "model": "civic ", "year": 2014 } | { "car_value": 6614 } | 200 | Lowercase and spaces ignored |
| 5 | { "model": "A", "year": 0 } | { "car_value": 100 } | 200 | Boundary: smallest valid year |
| 6 | { "model": "Task-Force", "year": -987 } | { "error": "there is an error" } | 400 | Negative year |
| 7 | { "model": "C200", "year": "twenty twenty" } | { "error": "there is an error" } | 400 | Wrong data type |
| 8 | { "year": 2020 } | { "error": "there is an error" } | 400 | Missing model |
| 9 | { "model": "", "year": 2020 } | { "error": "there is an error" } | 400 | Empty model |

Working for case 2: Civic = C(3) + I(9) + V(22) + I(9) + C(3) = 46 → 46 × 100 + 2014 = 6614
## How the expected outputs were worked out

**The rule:** every letter in the model is turned into a number by its
position in the alphabet (A=1, B=2 ... Z=26). Spaces, digits and symbols
are ignored. The letter numbers are added together, multiplied by 100,
and then the year is added.

    car_value = (sum of letter positions × 100) + year

| # | Letters used | Letter sum | Calculation | Result |
|---|---|---|---|---|
| 1 | C I V I C | 3+9+22+9+3 = 46 | 46 × 100 + 2020 | 6620 |
| 2 | C I V I C | 46 | 46 × 100 + 2014 | 6614 |
| 3 | (none — "911" has no letters) | 0 | 0 × 100 + 2020 | 2020 |
| 4 | C I V I C ("civic " → uppercase, space removed) | 46 | 46 × 100 + 2014 | 6614 |
| 5 | A | 1 | 1 × 100 + 0 | 100 |

## Why these inputs return an error

| # | Input problem | Why it's rejected |
|---|---|---|
| 6 | year is -987 | A car can't have a negative year. The brief says this is an error. |
| 7 | year is "twenty twenty" | Year must be a whole number. Text can't be added to the value. |
| 8 | model is missing | There's nothing to turn into letters, so no value can be calculated. |
| 9 | model is "" (empty) | Same as missing: an empty model isn't a real car. |

All errors return status 400 and `{ "error": "there is an error" }`