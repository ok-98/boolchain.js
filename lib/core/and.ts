import type { ArrayWithAtLeast2 } from 'only-types';
import type {
  BoolchainAsyncInput,
  BoolchainAsyncType,
  BoolchainType,
} from '../types/index.ts';
import { evaluate } from './utils.ts';

/**
 * Combines predicates or boolean values into a predicate that returns true
 * if every input is truthy. Stops at the first falsy input.
 *
 * @template A - The parameter types of the predicates.
 * @param inputs - At least two predicates or boolean values.
 * @returns A predicate with the same parameters as the inputs.
 */
export const and =
  <A extends unknown[]>(
    ...inputs: ArrayWithAtLeast2<BoolchainType<A> | boolean>
  ): BoolchainType<A> =>
  (...args) =>
    inputs.every((input) => evaluate(input, args));

/**
 * Combines sync or async predicates or boolean values into an async predicate
 * that resolves to true if every input is truthy. Awaits inputs in order and
 * stops at the first falsy one.
 *
 * @template A - The parameter types of the predicates.
 * @param inputs - At least two predicates or boolean values.
 * @returns An async predicate with the same parameters as the inputs.
 */
export const andAsync =
  <A extends unknown[]>(
    ...inputs: ArrayWithAtLeast2<BoolchainAsyncInput<A>>
  ): BoolchainAsyncType<A> =>
  async (...args) => {
    for (const input of inputs) {
      if (!(await evaluate(input, args))) {
        return false;
      }
    }
    return true;
  };
