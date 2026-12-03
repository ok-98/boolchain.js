import type { ArrayWithAtLeast2 } from 'only-types';
import type {
  BoolchainAsyncInput,
  BoolchainAsyncType,
  BoolchainType,
} from '../types/index.ts';
import { and, andAsync } from './and.ts';
import { not, notAsync } from './not.ts';

/**
 * Combines predicates or boolean values into a predicate that returns false
 * only if every input is truthy (NOT AND).
 *
 * @template A - The parameter types of the predicates.
 * @param inputs - At least two predicates or boolean values.
 * @returns A predicate with the same parameters as the inputs.
 */
export const nand = <A extends unknown[]>(
  ...inputs: ArrayWithAtLeast2<BoolchainType<A> | boolean>
): BoolchainType<A> => not(and(...inputs));

/**
 * Combines sync or async predicates or boolean values into an async predicate
 * that resolves to false only if every input is truthy (NOT AND).
 *
 * @template A - The parameter types of the predicates.
 * @param inputs - At least two predicates or boolean values.
 * @returns An async predicate with the same parameters as the inputs.
 */
export const nandAsync = <A extends unknown[]>(
  ...inputs: ArrayWithAtLeast2<BoolchainAsyncInput<A>>
): BoolchainAsyncType<A> => notAsync(andAsync(...inputs));
