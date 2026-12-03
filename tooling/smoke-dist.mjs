// Loads the built package the way consumers do (ESM import + CJS require, both
// flavors) and checks exports actually work. Runs as part of `pnpm build`.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

for (const [entry, exp] of Object.entries(pkg.exports)) {
  const esm = await import(new URL(`../${exp.import}`, import.meta.url));
  const cjs = require(`../${exp.require}`);
  for (const [kind, lib] of [
    ['esm', esm],
    ['cjs', cjs],
  ]) {
    const name = `${entry} ${kind}`;
    assert.equal(lib.and(true, () => true)(), true, `${name}: and`);
    assert.equal(lib.xor(true, false)(), true, `${name}: xor`);
    assert.equal(
      lib.chain(true).and(false).or(true).get(),
      true,
      `${name}: chain`,
    );
    assert.equal(
      await lib.orAsync(false, async () => true)(),
      true,
      `${name}: orAsync`,
    );
    assert.equal(
      await lib.notAsync(async () => false)(),
      true,
      `${name}: notAsync`,
    );
  }
}
console.log('dist smoke test passed');
