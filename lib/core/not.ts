import type {
  BoolchainAsyncInput,
  BoolchainAsyncType,
  BoolchainType,
} from '../types/index.ts';
import { evaluate } from './utils.ts';

/**
 * Negates a predicate or boolean value.
 *
 * @template A - The parameter types of the predicate.
 * @param input - A predicate or boolean value.
 * @returns A predicate with the same parameters that returns the negated result.
 */
export const not =
  <A extends unknown[]>(input: BoolchainType<A> | boolean): BoolchainType<A> =>
  (...args) =>
    !evaluate(input, args);

/**
 * Negates a sync or async predicate or boolean value.
 *
 * @template A - The parameter types of the predicate.
 * @param input - A predicate or boolean value.
 * @returns An async predicate with the same parameters that resolves to the negated result.
 */
export const notAsync =
  <A extends unknown[]>(input: BoolchainAsyncInput<A>): BoolchainAsyncType<A> =>
  async (...args) =>
    !(await evaluate(input, args));
