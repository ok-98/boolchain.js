import type { OptionalValue } from 'better-optional';
import type { TOrUndefined } from 'only-types';

/**
 * A predicate: a function with parameters `A` that returns a boolean.
 * The sync operators take predicates (or plain booleans) and return one.
 *
 * @template A - The parameter types of the predicate.
 */
export type BoolchainType<A extends unknown[] = any[]> = (
  ...args: A
) => boolean;

/**
 * An async predicate: a function with parameters `A` that returns a `Promise<boolean>`.
 * The async operators return one.
 *
 * @template A - The parameter types of the predicate.
 */
export type BoolchainAsyncType<A extends unknown[] = any[]> = (
  ...args: A
) => Promise<boolean>;

/**
 * An input of the async operators: a sync or async predicate, or a plain boolean.
 *
 * @template A - The parameter types of the predicate.
 */
export type BoolchainAsyncInput<A extends unknown[] = any[]> =
  ((...args: A) => boolean | Promise<boolean>) | boolean;

/**
 * Represents a value that can be either a boolean or a function that returns a boolean.
 */
export type ChainOfBoolInputValue = boolean | (() => boolean);

/**
 * Represents a chain of boolean values with various operations.
 * Every operation returns a new chain; the chain it is called on never changes.
 */
export type ChainOfBool = {
  /**
   * Performs a logical AND operation with the specified value.
   * On an empty chain, the value alone decides the result.
   * @param value - The value to perform the AND operation with. A function is not called if the chain is already false.
   * @returns A new ChainOfBool instance.
   */
  and: (value: ChainOfBoolInputValue) => ChainOfBool;

  /**
   * Performs a logical OR operation with the specified value.
   * On an empty chain, the value alone decides the result.
   * @param value - The value to perform the OR operation with. A function is not called if the chain is already true.
   * @returns A new ChainOfBool instance.
   */
  or: (value: ChainOfBoolInputValue) => ChainOfBool;

  /**
   * Gets the final boolean value of the chain.
   * @returns The boolean value, or `false` for an empty chain.
   */
  get: () => boolean;

  /**
   * Gets the final boolean value of the chain as an optional value.
   * @returns The optional boolean value, empty for an empty chain.
   */
  getOptional: () => OptionalValue<boolean>;

  /**
   * Filters the boolean value of the chain using the specified predicate.
   * @param predicate - The predicate function to filter the value.
   * @returns The filtered boolean value as an optional value.
   */
  filter: (predicate: (value: boolean) => boolean) => OptionalValue<boolean>;

  /**
   * Maps the boolean value of the chain to a new value using the specified mapper function.
   * @param mapper - The mapper function to transform the value.
   * @returns The transformed value, or `undefined` for an empty chain.
   */
  map: <T>(mapper: (value: boolean) => T) => TOrUndefined<T>;
};
