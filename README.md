**boolchain**

***

# Boolchain.js

**Boolchain** - chainable boolean functions.

---

![NPM Version](https://img.shields.io/npm/v/boolchain) ![NPM Downloads](https://img.shields.io/npm/dt/boolchain) ![npm bundle size](https://img.shields.io/bundlephobia/min/boolchain) ![npm bundle size](https://img.shields.io/bundlephobia/minzip/boolchain) ![Libraries.io dependency status for latest release](https://img.shields.io/librariesio/release/npm/boolchain) ![NPM License](https://img.shields.io/npm/l/boolchain)

---

## Usage

```ts
import { and, chain, not, or, xor } from 'boolchain';

const isEven = (n: number) => n % 2 === 0;
const isPositive = (n: number) => n > 0;

// Operators combine predicates (or plain booleans) into a new predicate
// with the same parameters.
const isPositiveEven = and(isEven, isPositive);
isPositiveEven(4); // true
not(isEven)(3); // true
or(isEven, isPositive)(-3); // false
xor(true, true, true)(); // true: an odd number of inputs are true

// chain evaluates values left to right; functions run only when needed.
chain(isPositiveEven(4))
  .and(() => isEven(7))
  .or(true)
  .get(); // true
```

Every operator has an async variant (`andAsync`, `orAsync`, `notAsync`, `nandAsync`, `xorAsync`) that accepts sync or async predicates and returns a `Promise<boolean>`.

`boolchain/nodeps` is the same API without bundled dependencies: install `better-optional` yourself.

## Install

Install using npm or your favourite package manager:

Install package:

```sh
# npm
npm install boolchain

# yarn
yarn add boolchain

# pnpm
pnpm add boolchain

# bun
bun install boolchain
```

<!-- DOCS -->
