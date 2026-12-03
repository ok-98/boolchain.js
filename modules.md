[**boolchain**](README.md)

***

# boolchain

## Namespaces

- [default](boolchain/namespaces/default.md)

## Functions

### and()

> **and**\<`T`\>(...`funcs`): `T`

Defined in: [and.ts:13](https://github.com/ok-98/boolchain.js/blob/main/lib/core/and.ts#L13)

Combines multiple functions or boolean values into a single function that returns true
if all functions return true or all boolean values are true.

#### Type Parameters

##### T

`T` *extends* `BoolchainType`\<`any`\>

The type of the functions being combined.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

The functions or boolean values to combine.

#### Returns

`T`

- A function that returns true if all functions return true or all boolean values are true.

***

### andAsync()

> **andAsync**\<`T`\>(...`funcs`): `T`

Defined in: [and.ts:40](https://github.com/ok-98/boolchain.js/blob/main/lib/core/and.ts#L40)

Combines multiple asynchronous functions or boolean values into a single asynchronous function.
The resulting function returns `true` if all functions return `true` or all boolean values are `true`,
otherwise it returns `false`.

#### Type Parameters

##### T

`T` *extends* `BoolchainAsyncType`\<`T`\>

The type of the asynchronous functions.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

An array of asynchronous functions or boolean values.

#### Returns

`T`

An asynchronous function that combines the provided functions or boolean values.

***

### boolchain()

> **boolchain**(`value?`): `ChainOfBool`

Defined in: [chain.ts:74](https://github.com/ok-98/boolchain.js/blob/main/lib/core/chain.ts#L74)

Creates a chain object that allows chaining boolean operations.

#### Parameters

##### value?

`ChainOfBoolInputValue`

The initial value for the chain.

#### Returns

`ChainOfBool`

A chain object with methods for performing boolean operations.

***

### nand()

> **nand**\<`T`\>(...`funcs`): `T`

Defined in: [nand.ts:13](https://github.com/ok-98/boolchain.js/blob/main/lib/core/nand.ts#L13)

Applies the NAND (Not AND) operation to the provided functions.

#### Type Parameters

##### T

`T` *extends* `BoolchainType`\<`T`\>

A type that extends `BoolchainType<T>`.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

An array of at least two functions or values of type `T` or unknown.

#### Returns

`T`

- The result of the NAND operation, cast to type `T`.

***

### nandAsync()

> **nandAsync**\<`T`\>(...`funcs`): `T`

Defined in: [nand.ts:24](https://github.com/ok-98/boolchain.js/blob/main/lib/core/nand.ts#L24)

Asynchronously performs a NAND operation on the provided functions.

#### Type Parameters

##### T

`T` *extends* `BoolchainAsyncType`\<`T`\>

A type that extends `BoolchainAsyncType<T>`.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

An array containing at least two functions or unknown values.

#### Returns

`T`

- The result of the NAND operation, cast to type `T`.

***

### not()

> **not**\<`T`\>(`func`): `T`

Defined in: [not.ts:12](https://github.com/ok-98/boolchain.js/blob/main/lib/core/not.ts#L12)

Returns a new function that negates the result of the provided function.

#### Type Parameters

##### T

`T` *extends* `BoolchainType`\<`T`\>

The type of the provided function.

#### Parameters

##### func

`unknown`

The function to negate.

#### Returns

`T`

- A new function that negates the result of the provided function.

***

### notAsync()

> **notAsync**\<`T`\>(`func`): `T`

Defined in: [not.ts:26](https://github.com/ok-98/boolchain.js/blob/main/lib/core/not.ts#L26)

Wraps an asynchronous function and returns a new function that negates the result of the original function.

#### Type Parameters

##### T

`T` *extends* `BoolchainAsyncType`\<`T`\>

The type of the original function.

#### Parameters

##### func

`unknown`

The original function to be wrapped.

#### Returns

`T`

- A new function that negates the result of the original function.

***

### or()

> **or**\<`T`\>(...`funcs`): `T`

Defined in: [or.ts:12](https://github.com/ok-98/boolchain.js/blob/main/lib/core/or.ts#L12)

Combines multiple functions or boolean values into a single function that returns true if any of the functions return true or any of the boolean values are true.

#### Type Parameters

##### T

`T` *extends* `BoolchainType`\<`T`\>

The type of the combined function.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

The functions or boolean values to be combined.

#### Returns

`T`

- The combined function.

***

### orAsync()

> **orAsync**\<`T`\>(...`funcs`): `T`

Defined in: [or.ts:39](https://github.com/ok-98/boolchain.js/blob/main/lib/core/or.ts#L39)

Combines multiple asynchronous functions or boolean values into a single function.
The resulting function returns `true` if any of the input functions return `true` or any of the input boolean values are `true`.
Otherwise, it returns `false`.

#### Type Parameters

##### T

`T` *extends* `BoolchainAsyncType`\<`T`\>

The type of the input functions.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

The input functions or boolean values.

#### Returns

`T`

- The combined function.

***

### xor()

> **xor**\<`T`\>(...`funcs`): `T`

Defined in: [xor.ts:16](https://github.com/ok-98/boolchain.js/blob/main/lib/core/xor.ts#L16)

Performs an exclusive OR (XOR) operation on the provided functions.
Returns a new function that returns true if an odd number of the provided functions return true,
and false otherwise.

#### Type Parameters

##### T

`T` *extends* `BoolchainType`\<`T`\>

The type of the functions.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

The functions to perform the XOR operation on.

#### Returns

`T`

- A new function that performs the XOR operation.

***

### xorAsync()

> **xorAsync**\<`T`\>(...`funcs`): `T`

Defined in: [xor.ts:27](https://github.com/ok-98/boolchain.js/blob/main/lib/core/xor.ts#L27)

Performs an exclusive OR (XOR) operation on the results of multiple asynchronous functions.

#### Type Parameters

##### T

`T` *extends* `BoolchainAsyncType`\<`T`\>

The type of the asynchronous function.

#### Parameters

##### funcs

...\[`unknown`, `unknown`, `...unknown[]`\]

An array of asynchronous functions.

#### Returns

`T`

A new asynchronous function that performs the XOR operation on the results of the input functions.

## References

### chain

Renames and re-exports [boolchain](#boolchain)
