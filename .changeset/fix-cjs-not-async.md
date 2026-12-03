---
'boolchain': patch
---

- Fix CommonJS entry: UMD builds are now `.cjs` (with `"type": "module"` the `.js` UMD loaded as ESM and `require('boolchain')` returned `{}`)
- Fix `notAsync` (and so `nandAsync`/`xorAsync`): it negated the pending Promise instead of the awaited result, always returning `false` for async functions
- Add `types` condition to package exports
- Require `only-utils` >= 2.0.0 and `better-optional` >= 1.2.2 (their CJS entries were broken too)
- `only-utils` and `better-optional` are no longer installed as dependencies: the main entry bundles them. They are peers for the type declarations and the `./nodeps` entry; `only-utils` is an optional peer, needed only with `./nodeps`
