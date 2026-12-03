[**boolchain**](README.md)

***

# boolchain

## Namespaces

- [default](boolchain/namespaces/default.md)

## Type Aliases

### BoolchainAsyncInput

> **BoolchainAsyncInput**\<`A`\> = ((...`args`) => `boolean` \| `Promise`\<`boolean`\>) \| `boolean`

Defined in: [types/index.ts:29](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L29)

An input of the async operators: a sync or async predicate, or a plain boolean.

#### Type Parameters

##### A

`A` *extends* `unknown`[] = `any`[]

The parameter types of the predicate.

***

### BoolchainAsyncType

> **BoolchainAsyncType**\<`A`\> = (...`args`) => `Promise`\<`boolean`\>

Defined in: [types/index.ts:20](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L20)

An async predicate: a function with parameters `A` that returns a `Promise<boolean>`.
The async operators return one.

#### Type Parameters

##### A

`A` *extends* `unknown`[] = `any`[]

The parameter types of the predicate.

#### Parameters

##### args

...`A`

#### Returns

`Promise`\<`boolean`\>

***

### BoolchainType

> **BoolchainType**\<`A`\> = (...`args`) => `boolean`

Defined in: [types/index.ts:10](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L10)

A predicate: a function with parameters `A` that returns a boolean.
The sync operators take predicates (or plain booleans) and return one.

#### Type Parameters

##### A

`A` *extends* `unknown`[] = `any`[]

The parameter types of the predicate.

#### Parameters

##### args

...`A`

#### Returns

`boolean`

***

### ChainOfBool

> **ChainOfBool** = `object`

Defined in: [types/index.ts:41](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L41)

Represents a chain of boolean values with various operations.
Every operation returns a new chain; the chain it is called on never changes.

#### Properties

##### and

> **and**: (`value`) => [`ChainOfBool`](#chainofbool)

Defined in: [types/index.ts:48](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L48)

Performs a logical AND operation with the specified value.
On an empty chain, the value alone decides the result.

###### Parameters

###### value

[`ChainOfBoolInputValue`](#chainofboolinputvalue)

The value to perform the AND operation with. A function is not called if the chain is already false.

###### Returns

[`ChainOfBool`](#chainofbool)

A new ChainOfBool instance.

##### filter

> **filter**: (`predicate`) => `OptionalValue`\<`boolean`\>

Defined in: [types/index.ts:75](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L75)

Filters the boolean value of the chain using the specified predicate.

###### Parameters

###### predicate

(`value`) => `boolean`

The predicate function to filter the value.

###### Returns

`OptionalValue`\<`boolean`\>

The filtered boolean value as an optional value.

##### get

> **get**: () => `boolean`

Defined in: [types/index.ts:62](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L62)

Gets the final boolean value of the chain.

###### Returns

`boolean`

The boolean value, or `false` for an empty chain.

##### getOptional

> **getOptional**: () => `OptionalValue`\<`boolean`\>

Defined in: [types/index.ts:68](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L68)

Gets the final boolean value of the chain as an optional value.

###### Returns

`OptionalValue`\<`boolean`\>

The optional boolean value, empty for an empty chain.

##### map

> **map**: \<`T`\>(`mapper`) => `TOrUndefined`\<`T`\>

Defined in: [types/index.ts:82](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L82)

Maps the boolean value of the chain to a new value using the specified mapper function.

###### Type Parameters

###### T

`T`

###### Parameters

###### mapper

(`value`) => `T`

The mapper function to transform the value.

###### Returns

`TOrUndefined`\<`T`\>

The transformed value, or `undefined` for an empty chain.

##### or

> **or**: (`value`) => [`ChainOfBool`](#chainofbool)

Defined in: [types/index.ts:56](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L56)

Performs a logical OR operation with the specified value.
On an empty chain, the value alone decides the result.

###### Parameters

###### value

[`ChainOfBoolInputValue`](#chainofboolinputvalue)

The value to perform the OR operation with. A function is not called if the chain is already true.

###### Returns

[`ChainOfBool`](#chainofbool)

A new ChainOfBool instance.

***

### ChainOfBoolInputValue

> **ChainOfBoolInputValue** = `boolean` \| (() => `boolean`)

Defined in: [types/index.ts:35](https://github.com/ok-98/boolchain.js/blob/main/lib/types/index.ts#L35)

Represents a value that can be either a boolean or a function that returns a boolean.

## Functions

### and()

> **and**\<`A`\>(...`inputs`): [`BoolchainType`](#boolchaintype)\<`A`\>

Defined in: [core/and.ts:18](https://github.com/ok-98/boolchain.js/blob/main/lib/core/and.ts#L18)

Combines predicates or boolean values into a predicate that returns true
if every input is truthy. Stops at the first falsy input.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[`boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, `boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, ...(boolean \| BoolchainType\<A\>)\[\]\]

At least two predicates or boolean values.

#### Returns

[`BoolchainType`](#boolchaintype)\<`A`\>

A predicate with the same parameters as the inputs.

***

### andAsync()

> **andAsync**\<`A`\>(...`inputs`): [`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

Defined in: [core/and.ts:34](https://github.com/ok-98/boolchain.js/blob/main/lib/core/and.ts#L34)

Combines sync or async predicates or boolean values into an async predicate
that resolves to true if every input is truthy. Awaits inputs in order and
stops at the first falsy one.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[[`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, [`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, `...BoolchainAsyncInput<A>[]`\]

At least two predicates or boolean values.

#### Returns

[`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

An async predicate with the same parameters as the inputs.

***

### boolchain()

> **boolchain**(`value?`): [`ChainOfBool`](#chainofbool)

Defined in: [core/chain.ts:31](https://github.com/ok-98/boolchain.js/blob/main/lib/core/chain.ts#L31)

Creates a chain object that allows chaining boolean operations.

#### Parameters

##### value?

[`ChainOfBoolInputValue`](#chainofboolinputvalue)

The initial value for the chain. Without one the chain is empty:
               `get()` returns `false`, and the first `and`/`or` value alone decides the result.

#### Returns

[`ChainOfBool`](#chainofbool)

A chain object with methods for performing boolean operations.

***

### nand()

> **nand**\<`A`\>(...`inputs`): [`BoolchainType`](#boolchaintype)\<`A`\>

Defined in: [core/nand.ts:18](https://github.com/ok-98/boolchain.js/blob/main/lib/core/nand.ts#L18)

Combines predicates or boolean values into a predicate that returns false
only if every input is truthy (NOT AND).

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[`boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, `boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, ...(boolean \| BoolchainType\<A\>)\[\]\]

At least two predicates or boolean values.

#### Returns

[`BoolchainType`](#boolchaintype)\<`A`\>

A predicate with the same parameters as the inputs.

***

### nandAsync()

> **nandAsync**\<`A`\>(...`inputs`): [`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

Defined in: [core/nand.ts:30](https://github.com/ok-98/boolchain.js/blob/main/lib/core/nand.ts#L30)

Combines sync or async predicates or boolean values into an async predicate
that resolves to false only if every input is truthy (NOT AND).

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[[`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, [`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, `...BoolchainAsyncInput<A>[]`\]

At least two predicates or boolean values.

#### Returns

[`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

An async predicate with the same parameters as the inputs.

***

### not()

> **not**\<`A`\>(`input`): [`BoolchainType`](#boolchaintype)\<`A`\>

Defined in: [core/not.ts:16](https://github.com/ok-98/boolchain.js/blob/main/lib/core/not.ts#L16)

Negates a predicate or boolean value.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicate.

#### Parameters

##### input

`boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>

A predicate or boolean value.

#### Returns

[`BoolchainType`](#boolchaintype)\<`A`\>

A predicate with the same parameters that returns the negated result.

***

### notAsync()

> **notAsync**\<`A`\>(`input`): [`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

Defined in: [core/not.ts:28](https://github.com/ok-98/boolchain.js/blob/main/lib/core/not.ts#L28)

Negates a sync or async predicate or boolean value.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicate.

#### Parameters

##### input

[`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>

A predicate or boolean value.

#### Returns

[`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

An async predicate with the same parameters that resolves to the negated result.

***

### or()

> **or**\<`A`\>(...`inputs`): [`BoolchainType`](#boolchaintype)\<`A`\>

Defined in: [core/or.ts:18](https://github.com/ok-98/boolchain.js/blob/main/lib/core/or.ts#L18)

Combines predicates or boolean values into a predicate that returns true
if any input is truthy. Stops at the first truthy input.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[`boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, `boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, ...(boolean \| BoolchainType\<A\>)\[\]\]

At least two predicates or boolean values.

#### Returns

[`BoolchainType`](#boolchaintype)\<`A`\>

A predicate with the same parameters as the inputs.

***

### orAsync()

> **orAsync**\<`A`\>(...`inputs`): [`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

Defined in: [core/or.ts:34](https://github.com/ok-98/boolchain.js/blob/main/lib/core/or.ts#L34)

Combines sync or async predicates or boolean values into an async predicate
that resolves to true if any input is truthy. Awaits inputs in order and
stops at the first truthy one.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[[`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, [`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, `...BoolchainAsyncInput<A>[]`\]

At least two predicates or boolean values.

#### Returns

[`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

An async predicate with the same parameters as the inputs.

***

### xor()

> **xor**\<`A`\>(...`inputs`): [`BoolchainType`](#boolchaintype)\<`A`\>

Defined in: [core/xor.ts:21](https://github.com/ok-98/boolchain.js/blob/main/lib/core/xor.ts#L21)

Combines predicates or boolean values into a predicate that returns true
if an odd number of inputs are truthy (exclusive OR). With two inputs that
means exactly one; in general it equals `a ^ b ^ c ...`, so nesting
`xor(a, xor(b, c))` gives the same result as `xor(a, b, c)`.
Every input is evaluated exactly once.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[`boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, `boolean` \| [`BoolchainType`](#boolchaintype)\<`A`\>, ...(boolean \| BoolchainType\<A\>)\[\]\]

At least two predicates or boolean values.

#### Returns

[`BoolchainType`](#boolchaintype)\<`A`\>

A predicate with the same parameters as the inputs.

***

### xorAsync()

> **xorAsync**\<`A`\>(...`inputs`): [`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

Defined in: [core/xor.ts:40](https://github.com/ok-98/boolchain.js/blob/main/lib/core/xor.ts#L40)

Combines sync or async predicates or boolean values into an async predicate
that resolves to true if an odd number of inputs are truthy (exclusive OR).
Awaits inputs in order; every input is evaluated exactly once.

#### Type Parameters

##### A

`A` *extends* `unknown`[]

The parameter types of the predicates.

#### Parameters

##### inputs

...\[[`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, [`BoolchainAsyncInput`](#boolchainasyncinput)\<`A`\>, `...BoolchainAsyncInput<A>[]`\]

At least two predicates or boolean values.

#### Returns

[`BoolchainAsyncType`](#boolchainasynctype)\<`A`\>

An async predicate with the same parameters as the inputs.

## References

### chain

Renames and re-exports [boolchain](#boolchain)
