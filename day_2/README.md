# Day 2: Data types and Git workflow

## Built
`type.js`: a flight booking record that uses each JavaScript data type and
prints every value with its `typeof`.
- string: passenger name, flight number
- number: age, ticket price
- boolean: whether the ticket is paid
- null: seat (not chosen yet)
- undefined: return date (declared, never given a value)
- object: route `{ from: "Kigali", to: "Nairobi" }`
- Conversion: price `"350"` arrives as text, converted with `Number()`, plus 50 tax = 400

Also added a `.gitignore` so `node_modules/` and `.env` never go to GitHub.

Run it:
```bash
node day_2/type.js
```

## Learned
- JavaScript has 8 data types: number, bigint, string, boolean, null, undefined, symbol, object
- `null` = empty on purpose; `undefined` = never given a value
- `typeof null` says "object" because of an old JavaScript bug from 1995
- `+` with text joins: `"5" + 2` = `"52"`; `-` converts to numbers: `"5" - 2` = `3`
- `Number("hello")` gives `NaN` (Not a Number)
- 3 ways to convert text to a number: `Number()`, `* 1`, unary `+`
- Git: branch, commit, pull request, merge (GitHub Skills exercise)
- `git log --oneline` shows my commit history

## Hard part
Creating `.gitignore` in the right place: VS Code had only the `day_2` folder
open, so the file was created inside `day_2` instead of at the top of the repo.