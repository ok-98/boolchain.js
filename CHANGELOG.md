# boolchain

## 1.0.0

### Major Changes

- 2bdf2c6: **Breaking:**

  - `xor` / `xorAsync` with 3 or more inputs now return true when an **odd number** of inputs are true (like `a ^ b ^ c`). They used to return true when at least one but not all inputs were true. With 2 inputs nothing changes.
  - Operators are now typed by their predicates' parameters: `and(isEven, isPositive)` is `(num: number) => boolean`, so wrong arguments and mismatched predicates fail to compile. Plain inputs must be `boolean`. `BoolchainType` / `BoolchainAsyncType` now take the parameter tuple (`BoolchainType<[number]>`) instead of a function type.
  - `and` / `andAsync` judge function results by truthiness, like `or` and plain values (a function returning `0` or `null` used to count as true).

  **Fixes:**

  - `xor` / `xorAsync` call each function once (they called each twice).
  - `chain`: `and`/`or` on an empty chain no longer change that chain; `map` on an empty chain returns `undefined` instead of throwing; function results become booleans.
  - The async operators accept sync predicates too.
  - Public types (`ChainOfBool`, `ChainOfBoolInputValue`, `BoolchainType`, `BoolchainAsyncType`, `BoolchainAsyncInput`) are exported from the package entry.

### Patch Changes

- 55b19bc: - Fix CommonJS entry: UMD builds are now `.cjs` (with `"type": "module"` the `.js` UMD loaded as ESM and `require('boolchain')` returned `{}`)
  - Fix `notAsync` (and so `nandAsync`/`xorAsync`): it negated the pending Promise instead of the awaited result, always returning `false` for async functions
  - Add `types` condition to package exports
  - Require `better-optional` >= 1.2.2 (its CJS entry was broken too)
  - `better-optional` is no longer installed as a dependency: the main entry bundles it. It is a peer (with `only-types`) for the type declarations and the `./nodeps` entry
  - `only-utils` is no longer used at all

## 0.5.1

### Patch Changes

- type updates

## 0.5.0

### Minor Changes

- removed jsr

## 0.4.1

### Patch Changes

- jsr fixes

## 0.4.0

### Minor Changes

- jsr support

## 0.3.2

### Patch Changes

- updated dependencies

## 0.3.0

### Minor Changes

- added "chain" function to chain booleans

## 0.2.6

### Patch Changes

- bb39cbe: improved readme

## 0.2.2

### Patch Changes

- package json type fix

## 0.2.0

### Minor Changes

- updated to nodenext

## 0.1.1

### Patch Changes

- fixed notAsync not accepting booleans

## 0.1.0

### Minor Changes

- added async variants

## 0.0.4

### Patch Changes

- fixed exports

## 0.0.3

### Patch Changes

- added or
- added xor
- added and

## 0.0.2

### Patch Changes

- fixed type export

## 0.0.1

### Patch Changes

- added not
