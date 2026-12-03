---
'boolchain': minor
---

**Breaking:**

- `xor` / `xorAsync` with 3 or more inputs now return true when an **odd number** of inputs are true (like `a ^ b ^ c`). They used to return true when at least one but not all inputs were true. With 2 inputs nothing changes.
- Operators are now typed by their predicates' parameters: `and(isEven, isPositive)` is `(num: number) => boolean`, so wrong arguments and mismatched predicates fail to compile. Plain inputs must be `boolean`. `BoolchainType` / `BoolchainAsyncType` now take the parameter tuple (`BoolchainType<[number]>`) instead of a function type.
- `and` / `andAsync` judge function results by truthiness, like `or` and plain values (a function returning `0` or `null` used to count as true).

**Fixes:**

- `xor` / `xorAsync` call each function once (they called each twice).
- `chain`: `and`/`or` on an empty chain no longer change that chain; `map` on an empty chain returns `undefined` instead of throwing; function results become booleans.
- The async operators accept sync predicates too.
- Public types (`ChainOfBool`, `ChainOfBoolInputValue`, `BoolchainType`, `BoolchainAsyncType`, `BoolchainAsyncInput`) are exported from the package entry.
