import { describe, expect, it } from 'vitest';
import { and } from './and.js';
import { nandAsync } from './nand.js';
import { not, notAsync } from './not.js';
import { or } from './or.js';
import { xor, xorAsync } from './xor.js';

describe('function-utils', () => {
  describe('not', () => {
    it('should return the negation of the input function', () => {
      const isEven = (num: number) => num % 2 === 0;
      const isOdd = not(isEven);
      expect(isOdd(3)).toBe(true);
      expect(isOdd(4)).toBe(false);
    });
  });

  describe('and', () => {
    it('should return true if all functions return true', () => {
      const isEven = (num: number) => num % 2 === 0;
      const isPositive = (num: number) => num > 0;
      const isEvenAndPositive = and(isEven, isPositive);
      expect(isEvenAndPositive(4)).toBe(true);
      expect(isEvenAndPositive(3)).toBe(false);
    });

    it('should return false if any function returns false', () => {
      const isEven = (num: number) => num % 2 === 0;
      const isPositive = (num: number) => num > 0;
      const isEvenAndPositive = and(isEven, isPositive);
      expect(isEvenAndPositive(4)).toBe(true);
      expect(isEvenAndPositive(-3)).toBe(false);
    });
  });

  describe('or', () => {
    it('should return true if any function returns true', () => {
      const isEven = (num: number) => num % 2 === 0;
      const isPositive = (num: number) => num > 0;
      const isEvenOrPositive = or(isEven, isPositive);
      expect(isEvenOrPositive(4)).toBe(true);
      expect(isEvenOrPositive(-2)).toBe(true);
    });

    it('should return false if all functions return false', () => {
      const isEven = (num: number) => num % 2 === 0;
      const isPositive = (num: number) => num > 0;
      const isEvenOrPositive = or(isEven, isPositive);
      expect(isEvenOrPositive(-3)).toBe(false);
      expect(isEvenOrPositive(-23)).toBe(false);
    });

    it('should return true if any value is truthy', () => {
      const value1 = true;
      const value2 = 1;
      const value3 = 'test';
      const value4 = null;
      const value5 = undefined;
      const value6 = 0;
      const value7 = false;
      const value8 = '';
      const value9 = NaN;
      const value10 = [] as unknown[];
      const value11 = {};
      const value12 = () => {};
      const value13 = Symbol();
      const value14 = new Date();
      const value15 = /test/;
      const value16 = new Map();
      const value17 = new Set();
      const value18 = new Error();
      const value19 = new Promise(() => {});
      const isTruthy = or(
        value1,
        value2,
        value3,
        value4,
        value5,
        value6,
        value7,
        value8,
        value9,
        value10,
        value11,
        value12,
        value13,
        value14,
        value15,
        value16,
        value17,
        value18,
        value19,
      );
      expect(isTruthy()).toBe(true);
    });

    it('should return false if all values are falsy', () => {
      const value1 = false;
      const value2 = 0;
      const value3 = '';
      const value4 = null;
      const value5 = undefined;
      const value6 = NaN;
      const isTruthy = or(value1, value2, value3, value4, value5, value6);
      expect(isTruthy()).toBe(false);
    });
  });

  describe('xor', () => {
    it('should return true if exactly one function returns true', () => {
      const isEven = (num: number) => num % 2 === 0;
      const isPositive = (num: number) => num > 0;
      const isEvenXorPositive = xor(isEven, isPositive);
      expect(isEvenXorPositive(-2)).toBe(true);
      expect(isEvenXorPositive(3)).toBe(true);
      expect(isEvenXorPositive(0)).toBe(true);
    });

    it('should return false if no function or more than one function returns true', () => {
      const isEven = (num: number) => num % 2 === 0;
      const isPositive = (num: number) => num > 0;
      const isEvenXorPositive = xor(isEven, isPositive);
      expect(isEvenXorPositive(4)).toBe(false);
      expect(isEvenXorPositive(-3)).toBe(false);
    });
  });

  describe('async', () => {
    const isEven = async (num: number) => num % 2 === 0;
    const isPositive = async (num: number) => num > 0;

    it('notAsync negates the awaited result', async () => {
      expect(await notAsync(isEven)(3)).toBe(true);
      expect(await notAsync(isEven)(4)).toBe(false);
    });

    it('nandAsync is false only when all are true', async () => {
      expect(await nandAsync(isEven, isPositive)(4)).toBe(false);
      expect(await nandAsync(isEven, isPositive)(3)).toBe(true);
    });

    it('xorAsync is true when exactly one is true', async () => {
      expect(await xorAsync(isEven, isPositive)(3)).toBe(true);
      expect(await xorAsync(isEven, isPositive)(4)).toBe(false);
      expect(await xorAsync(isEven, isPositive)(-3)).toBe(false);
    });
  });
});
