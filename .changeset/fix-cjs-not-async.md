---
'boolchain': patch
---

- Fix CommonJS entry: UMD builds are now `.cjs` (with `"type": "module"` the `.js` UMD loaded as ESM and `require('boolchain')` returned `{}`)
- Fix `notAsync` (and so `nandAsync`/`xorAsync`): it negated the pending Promise instead of the awaited result, always returning `false` for async functions
- Add `types` condition to package exports
- Require `better-optional` >= 1.2.2 (its CJS entry was broken too)
- `better-optional` is no longer installed as a dependency: the main entry bundles it. It is a peer (with `only-types`) for the type declarations and the `./nodeps` entry
- `only-utils` is no longer used at all
