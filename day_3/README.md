# Day 3: Operators, comparisons and decisions

## Built

`baggage.js`: an airline baggage fee calculator.

- Economy: 23 kg free; Business: 32 kg free
- 10 USD for every kg over the free limit
- Bags over 45 kg are refused
- Unknown classes get an error message

Also `practice.js`: an even/odd checker that rejects text with `Number.isNaN()`, plus a one-line version using `? :`.

Run it:

```bash
node day_3/baggage.js
```

## Tests

| Class    | Weight | Result        |
| -------- | ------ | ------------- |
| economy  | 20 kg  | 0 USD         |
| economy  | 23 kg  | 0 USD         |
| economy  | 25 kg  | 20 USD        |
| business | 40 kg  | 80 USD        |
| economy  | 46 kg  | refused       |
| first    | 20 kg  | invalid class |

## Learned

- Always use `===` instead of `==`, because `==` converts types first
- `%` gives the remainder, so `% 2` checks even/odd
- `if / else if / else`: only the first true branch runs
- `? :` writes a simple if/else in one line
- `||` returns the first truthy value; `??` only falls back for `null` or `undefined`
- `prompt` and `alert` only work in the browser, not in Node.js
- Order of checks matters: check invalid cases (too heavy, not a number) first

## Hard part

I tried to remove the repeated economy/business code using `||`, but it mixed
both classes' limits and gave wrong fees ($170 instead of $80). `||` doesn't
choose between options; it just checks both. I kept the version that passes
every test and will refactor it later with functions.

## Fixed

Fixed my Git email so commits count on my graph
