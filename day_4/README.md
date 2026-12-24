# Day 4: Loops and switch

## Built
`fare-table.js`: a group fare table that prints the price for 1 to 10 passengers.
- `switch` picks the price per passenger (`baseFare`) once, before the loop:
  economy 350, premium 550, business 900 USD
- One `for` loop prints all 10 rows for any class
- Groups of 3 or more get 10% off, shown with a note on the row
- An unknown class prints an error and no table

Also `practice.js`: skipping multiples of 3 with `continue`, summing 1 to 100
with `while` (5050), and day names with `switch`.

Run it:
```bash
node day_4/fare-table.js
```

## Tests
| Class | 1 passenger | 3 passengers | 10 passengers |
|---|---|---|---|
| economy | 350 | 945 | 3150 |
| premium | 550 | 1485 | 4950 |
| business | 900 | 2430 | 8100 |
| first | error, no table | | |

## Learned
- `for` when I know how many times; `while` when I don't; `do...while` runs at least once
- The `for` step can be any amount: `i += 2` jumps straight to even numbers
- `continue` skips one round; `break` stops the loop
- `switch` is for one value with fixed options; every `case` needs `break`
- `if` is for ranges and combined conditions
- A value that belongs to one row should be created inside the loop

## Hard part
My first version put the `switch` inside the loop, so it printed double rows
and the error 10 times. The fix was to decide the price once, before the loop,
store it in `baseFare`, and let one loop use it for every class.