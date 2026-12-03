import { Optional, OptionalValue } from 'better-optional';
import type { ChainOfBool, ChainOfBoolInputValue } from '../types/index.ts';
import { evaluate } from './utils.ts';

const toBoolean = (value: ChainOfBoolInputValue): boolean =>
  Boolean(evaluate(value, []));

/**
 * Builds a chain around an immutable state. `and`/`or` return new chains, so
 * the chain an operation is called on never changes. `&&`/`||` keep the
 * short-circuit: a function input is not called once the result is decided.
 */
const fromState = (state: OptionalValue<boolean>): ChainOfBool => ({
  and: (value) =>
    fromState(Optional.of(state.orElse(true) && toBoolean(value))),
  or: (value) =>
    fromState(Optional.of(state.orElse(false) || toBoolean(value))),
  get: () => state.orElse(false),
  getOptional: () => state,
  filter: (predicate) => state.filter(predicate),
  map: (mapper) => state.map(mapper).orElse(undefined),
});

/**
 * Creates a chain object that allows chaining boolean operations.
 *
 * @param value - The initial value for the chain. Without one the chain is empty:
 *                `get()` returns `false`, and the first `and`/`or` value alone decides the result.
 * @returns A chain object with methods for performing boolean operations.
 */
export const chain = (value?: ChainOfBoolInputValue): ChainOfBool =>
  fromState(
    value === undefined
      ? Optional.empty<boolean>()
      : Optional.of(toBoolean(value)),
  );
