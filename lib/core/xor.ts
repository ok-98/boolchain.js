import type { ArrayWithAtLeast2 } from 'only-types';
import type {
  BoolchainAsyncInput,
  BoolchainAsyncType,
  BoolchainType,
} from '../types/index.ts';
import { evaluate } from './utils.ts';

/**
 * Combines predicates or boolean values into a predicate that returns true
 * if an odd number of inputs are truthy (exclusive OR). With two inputs that
 * means exactly one; in general it equals `a ^ b ^ c ...`, so nesting
 * `xor(a, xor(b, c))` gives the same result as `xor(a, b, c)`.
 * Every input is evaluated exactly once.
 *
 * @template A - The parameter types of the predicates.
 * @param inputs - At least two predicates or boolean values.
 * @returns A predicate with the same parameters as the inputs.
 */
export const xor =
  <A extends unknown[]>(
    ...inputs: ArrayWithAtLeast2<BoolchainType<A> | boolean>
  ): BoolchainType<A> =>
  (...args) =>
    inputs.reduce<boolean>(
      (odd, input) => (evaluate(input, args) ? !odd : odd),
      false,
    );

/**
 * Combines sync or async predicates or boolean values into an async predicate
 * that resolves to true if an odd number of inputs are truthy (exclusive OR).
 * Awaits inputs in order; every input is evaluated exactly once.
 *
 * @template A - The parameter types of the predicates.
 * @param inputs - At least two predicates or boolean values.
 * @returns An async predicate with the same parameters as the inputs.
 */
export const xorAsync =
  <A extends unknown[]>(
    ...inputs: ArrayWithAtLeast2<BoolchainAsyncInput<A>>
  ): BoolchainAsyncType<A> =>
  async (...args) => {
    let odd = false;
    for (const input of inputs) {
      if (await evaluate(input, args)) {
        odd = !odd;
      }
    }
    return odd;
  };
