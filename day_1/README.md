# Day 1: Setup and first JavaScript

## Built
`fare.js`: a flight fare calculator that runs with Node.js.
- Base fare, currency, discount rate and group threshold stored as `const`
- Passenger name, destination and passenger count stored as `let`
- 10% group discount for 3 or more passengers
- Prints a booking summary, including whether the discount was applied

Run it:
```bash
node day_1/fare.js
```

## Learned
- Node.js runs JavaScript outside the browser
- `const` for values that never change, `let` for values that can change
- Template strings (`${...}`) make clear output
- Naming: camelCase for variables, UPPER_SNAKE_CASE for fixed constants
- Git basics: clone, add, commit, push, and why commands go in the terminal, not the code file

## Hard part
Git was set up in the wrong folder (my whole user folder). I fixed it by
switching off that repository, cloning my GitHub repo properly and moving
`fare.js` into `day_1`.

## Tests
| Passengers | Expected total | Discount |
|---|---|---|
| 1 | 350 USD | No |
| 3 | 945 USD | Yes |
| 5 | 1575 USD | Yes |