import { isFunction } from '../util/is-function.ts';

/**
 * Resolves an operator input: calls it with `args` if it is a function,
 * otherwise returns it as is. Callers judge the result by truthiness.
 *
 * @param input - A predicate or a plain value.
 * @param args - The arguments to call a predicate with.
 * @returns The predicate's result, or the value itself.
 */
export const evaluate = (input: unknown, args: unknown[]): unknown =>
  isFunction(input) ? input(...args) : input;
