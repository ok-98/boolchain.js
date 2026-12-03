import { describe, expect, expectTypeOf, it } from 'vitest';
import { and, andAsync } from './and.ts';
import { chain } from './chain.ts';
import { nand, nandAsync } from './nand.ts';
import { not, notAsync } from './not.ts';
import { or, orAsync } from './or.ts';
import { xor, xorAsync } from './xor.ts';

const isEven = (num: number) => num % 2 === 0;
const isPositive = (num: number) => num > 0;
const isEvenAsync = async (num: number) => num % 2 === 0;
const isPositiveAsync = async (num: number) => num > 0;

describe('not', () => {
  it('negates the input function', () => {
    const isOdd = not(isEven);
    expect(isOdd(3)).toBe(true);
    expect(isOdd(4)).toBe(false);
  });

  it('negates a plain value', () => {
    expect(not(true)()).toBe(false);
    expect(not(false)()).toBe(true);
  });
});

describe('and', () => {
  it('is true only if all functions return true', () => {
    const isEvenAndPositive = and(isEven, isPositive);
    expect(isEvenAndPositive(4)).toBe(true);
    expect(isEvenAndPositive(3)).toBe(false);
    expect(isEvenAndPositive(-2)).toBe(false);
  });

  it('judges function results and plain values by truthiness alike', () => {
    const zero = (() => 0) as unknown as () => boolean;
    expect(and(zero, true)()).toBe(false);
    expect(and(0 as unknown as boolean, true)()).toBe(false);
  });

  it('short-circuits on the first false', () => {
    let calls = 0;
    const counted = () => (calls++, true);
    and(false, counted)();
    expect(calls).toBe(0);
  });
});

describe('or', () => {
  it('is true if any function returns true', () => {
    const isEvenOrPositive = or(isEven, isPositive);
    expect(isEvenOrPositive(4)).toBe(true);
    expect(isEvenOrPositive(-2)).toBe(true);
    expect(isEvenOrPositive(-3)).toBe(false);
  });

  it('is true if any value is truthy', () => {
    const values = [null, undefined, 0, false, '', NaN, [], {}, Symbol(), 1];
    expect(or(...(values as unknown as [boolean, boolean]))()).toBe(true);
  });

  it('is false if all values are falsy', () => {
    const values = [false, 0, '', null, undefined, NaN];
    expect(or(...(values as unknown as [boolean, boolean]))()).toBe(false);
  });
});

describe('nand', () => {
  it('is false only if all are true', () => {
    expect(nand(isEven, isPositive)(4)).toBe(false);
    expect(nand(isEven, isPositive)(3)).toBe(true);
    expect(nand(true, true, false)()).toBe(true);
  });
});

describe('xor', () => {
  it('with two inputs, is true if exactly one is true', () => {
    const isEvenXorPositive = xor(isEven, isPositive);
    expect(isEvenXorPositive(-2)).toBe(true);
    expect(isEvenXorPositive(3)).toBe(true);
    expect(isEvenXorPositive(4)).toBe(false);
    expect(isEvenXorPositive(-3)).toBe(false);
  });

  it('is true if an odd number of inputs are true', () => {
    expect(xor(true, true, false)()).toBe(false);
    expect(xor(true, true, true)()).toBe(true);
    expect(xor(true, false, false)()).toBe(true);
    expect(xor(false, false, false)()).toBe(false);
  });

  it('nests like a ^ b ^ c', () => {
    expect(xor(true, xor(true, true))()).toBe(xor(true, true, true)());
  });

  it('calls each function once', () => {
    let calls = 0;
    const counted = () => (calls++, true);
    xor(counted, false)();
    expect(calls).toBe(1);
  });
});

describe('async', () => {
  it('andAsync / orAsync await each result', async () => {
    expect(await andAsync(isEvenAsync, isPositiveAsync)(4)).toBe(true);
    expect(await andAsync(isEvenAsync, isPositiveAsync)(3)).toBe(false);
    expect(await orAsync(isEvenAsync, isPositiveAsync)(-2)).toBe(true);
    expect(await orAsync(isEvenAsync, isPositiveAsync)(-3)).toBe(false);
  });

  it('andAsync judges results by truthiness', async () => {
    const nullish = (async () => null) as unknown as () => Promise<boolean>;
    expect(await andAsync(nullish, true)()).toBe(false);
  });

  it('accepts sync functions and plain values', async () => {
    expect(await andAsync(isEven, true)(4)).toBe(true);
    expect(await orAsync(false, isPositive)(1)).toBe(true);
  });

  it('notAsync negates the awaited result', async () => {
    expect(await notAsync(isEvenAsync)(3)).toBe(true);
    expect(await notAsync(isEvenAsync)(4)).toBe(false);
  });

  it('nandAsync is false only when all are true', async () => {
    expect(await nandAsync(isEvenAsync, isPositiveAsync)(4)).toBe(false);
    expect(await nandAsync(isEvenAsync, isPositiveAsync)(3)).toBe(true);
  });

  it('xorAsync is true if an odd number are true, calling each once', async () => {
    let calls = 0;
    const counted = async () => (calls++, true);
    expect(await xorAsync(counted, true, true)()).toBe(true);
    expect(calls).toBe(1);
    expect(await xorAsync(isEvenAsync, isPositiveAsync)(3)).toBe(true);
    expect(await xorAsync(isEvenAsync, isPositiveAsync)(4)).toBe(false);
  });
});

describe('chain', () => {
  it('combines values left to right', () => {
    expect(chain(true).and(false).or(true).get()).toBe(true);
    expect(
      chain(true)
        .and(() => false)
        .get(),
    ).toBe(false);
    expect(
      chain(false)
        .or(() => true)
        .get(),
    ).toBe(true);
  });

  it('empty chain: get is false, and seeds true, or seeds false', () => {
    expect(chain().get()).toBe(false);
    expect(chain().and(true).get()).toBe(true);
    expect(chain().or(false).get()).toBe(false);
  });

  it('does not change the chain it is called on', () => {
    const empty = chain();
    empty.and(true);
    expect(empty.get()).toBe(false);
    expect(empty.getOptional().isPresent()).toBe(false);

    const base = chain(true);
    base.and(false);
    expect(base.get()).toBe(true);
  });

  it('does not call functions after the result is decided', () => {
    let calls = 0;
    const counted = () => (calls++, true);
    chain(false).and(counted);
    chain(true).or(counted);
    expect(calls).toBe(0);
  });

  it('returns booleans from loosely typed functions', () => {
    const one = (() => 1) as unknown as () => boolean;
    expect(chain(one).get()).toBe(true);
    expect(chain(true).and(one).get()).toBe(true);
  });

  it('map returns undefined on an empty chain', () => {
    expect(chain(false).map((v) => (v ? 1 : 2))).toBe(2);
    expect(chain().map((v) => v)).toBeUndefined();
  });

  it('filter keeps or drops the value', () => {
    expect(
      chain(true)
        .filter((v) => v)
        .isPresent(),
    ).toBe(true);
    expect(
      chain(true)
        .filter((v) => !v)
        .isPresent(),
    ).toBe(false);
  });
});

// Type-level checks: verified by `tsc` in `pnpm build`, never executed.
export const typeChecks = () => {
  expectTypeOf(and(isEven, isPositive)).toEqualTypeOf<
    (num: number) => boolean
  >();
  expectTypeOf(not(isEven)).toEqualTypeOf<(num: number) => boolean>();
  expectTypeOf(andAsync(isEvenAsync, true)).toEqualTypeOf<
    (num: number) => Promise<boolean>
  >();
  // @ts-expect-error wrong argument type
  and(isEven, isPositive)('4');
  // @ts-expect-error wrong argument type
  not(isEven)({});
  // @ts-expect-error predicates with different parameters
  or(isEven, (s: string) => s.length > 0);
};
