# 🔥 Day 6: call, apply, bind + Polyfills

> **Goal**: Master explicit binding methods and write polyfills - a favorite interview topic.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Function.prototype.call()

**Syntax**: `fn.call(thisArg, arg1, arg2, ...)`

```js
function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person = { name: 'Alice' };
greet.call(person, 'Hello', '!'); // "Hello, Alice!"
```

**Use Cases:**
- Borrow methods from other objects
- Invoke function with specific context
- Call parent constructor in inheritance

```js
// Method borrowing
const arr = [1, 2, 3];
const max = Math.max.call(null, ...arr); // 3

// Convert array-like to array
function toArray() {
  return Array.prototype.slice.call(arguments);
}
console.log(toArray(1, 2, 3)); // [1, 2, 3]
```

---

### 2. Function.prototype.apply()

**Syntax**: `fn.apply(thisArg, [argsArray])`

```js
function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person = { name: 'Bob' };
greet.apply(person, ['Hi', '?']); // "Hi, Bob?"
```

**Use Cases:**
```js
// Pass array as arguments
const numbers = [5, 6, 2, 3, 7];
const max = Math.max.apply(null, numbers); // 7
// Modern alternative: Math.max(...numbers)

// Merge arrays (before spread)
const arr1 = [1, 2];
const arr2 = [3, 4];
Array.prototype.push.apply(arr1, arr2); // arr1 = [1,2,3,4]
```

---

### 3. Function.prototype.bind()

**Syntax**: `const boundFn = fn.bind(thisArg, arg1, arg2, ...)`

```js
function greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}

const person = { name: 'Charlie' };
const greetCharlie = greet.bind(person);
greetCharlie('Hey'); // "Hey, Charlie"

// Partial application
const sayHiToCharlie = greet.bind(person, 'Hi');
sayHiToCharlie(); // "Hi, Charlie"
```

**Key Difference**: `bind` returns a NEW function; `call/apply` invoke immediately.

---

### 4. Polyfills (Interview Must-Know!)

#### call Polyfill
```js
Function.prototype.myCall = function(context = window, ...args) {
  // Prevent calling on non-function
  if (typeof this !== 'function') {
    throw new TypeError('Not a function');
  }
  
  // Create unique property to avoid overwriting
  const fnSymbol = Symbol('fn');
  context[fnSymbol] = this;
  
  // Execute and get result
  const result = context[fnSymbol](...args);
  
  // Cleanup
  delete context[fnSymbol];
  
  return result;
};
```

#### apply Polyfill
```js
Function.prototype.myApply = function(context = window, args = []) {
  if (typeof this !== 'function') {
    throw new TypeError('Not a function');
  }
  
  const fnSymbol = Symbol('fn');
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);
  delete context[fnSymbol];
  
  return result;
};
```

#### bind Polyfill
```js
Function.prototype.myBind = function(context, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('Not a function');
  }
  
  const originalFn = this;
  
  return function boundFunction(...moreArgs) {
    // Handle new operator
    if (this instanceof boundFunction) {
      return new originalFn(...args, ...moreArgs);
    }
    return originalFn.apply(context, [...args, ...moreArgs]);
  };
};
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is the difference between call and apply?**
`call` takes arguments separately: `fn.call(obj, a, b)`
`apply` takes arguments as array: `fn.apply(obj, [a, b])`

**Q2: What does bind return?**
A new function with `this` permanently bound to the provided context.

**Q3: Can you call bind multiple times?**
Yes, but only the FIRST bind matters. Subsequent binds don't change `this`.

**Q4: When would you use call/apply/bind?**
- call/apply: Immediate invocation with different context
- bind: Create reusable function with fixed context (event handlers, callbacks)

**Q5: What happens if you pass null to call/apply?**
In non-strict mode, `this` becomes global object. In strict mode, `this` is `null`.

**Q6: Can you use call/apply/bind with arrow functions?**
Yes, but it won't change `this`. Arrow functions have lexical `this`.

**Q7: What is method borrowing?**
Using another object's method with call/apply: `Array.prototype.slice.call(arrayLike)`

**Q8: How is bind different from call?**
`call` invokes immediately; `bind` returns a new function for later use.

**Q9: What is partial application with bind?**
Pre-filling some arguments: `const add5 = add.bind(null, 5)`

**Q10: Why use Symbol in polyfills?**
To avoid overwriting existing properties on the context object.

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
const obj = { a: 1 };
function fn() { return this.a; }
console.log(fn.bind(obj).bind({ a: 2 })());
```
**Answer**: `1`. First bind wins, subsequent binds are ignored.

**Q12: Output?**
```js
function fn() { console.log(this); }
fn.call(5);
```
**Answer**: `Number {5}` (non-strict) or `5` (primitive in strict mode). Primitives are boxed in non-strict.

**Q13: Implement a function to curry using bind:**
```js
function multiply(a, b, c) { return a * b * c; }
const partial = multiply.bind(null, 2);
console.log(partial(3, 4)); // 24
```

**Q14: Output?**
```js
const obj = { x: 1 };
const fn = function() { return this.x; }.bind(obj);
console.log(fn.call({ x: 2 }));
```
**Answer**: `1`. Bound functions ignore call's `this` argument.

**Q15: What's wrong with this polyfill?**
```js
Function.prototype.myCall = function(ctx, ...args) {
  ctx.fn = this;
  return ctx.fn(...args);
};
```
**Answer**: Doesn't delete `fn` after, may overwrite existing `fn` property.

**Q16: How to make bind work with `new`?**
In polyfill, check `this instanceof boundFunction` and use `new originalFn(...)`.

**Q17: Output?**
```js
const arr = [1, 2, 3];
const fn = Array.prototype.pop;
fn.call(arr);
console.log(arr);
```
**Answer**: `[1, 2]`. Method borrowing - pop modifies original array.

**Q18: Implement bind using call:**
```js
Function.prototype.myBind = function(context, ...args) {
  const fn = this;
  return function(...moreArgs) {
    return fn.call(context, ...args, ...moreArgs);
  };
};
```

**Q19: Output?**
```js
'use strict';
function fn() { console.log(this); }
fn.call(null);
fn.call(undefined);
```
**Answer**: `null`, `undefined`. Strict mode doesn't coerce to global object.

**Q20: Use apply to find max in nested array:**
```js
const nested = [[1, 2], [3, 4], [5, 6]];
const flat = [].concat.apply([], nested);
const max = Math.max.apply(null, flat); // 6
```

---

## 💻 Practical Challenges

### Challenge 1: Implement call Polyfill
```js
Function.prototype.myCall = function(context = globalThis, ...args) {
  const sym = Symbol();
  context[sym] = this;
  const result = context[sym](...args);
  delete context[sym];
  return result;
};

// Test
function greet(msg) { return `${msg}, ${this.name}`; }
console.log(greet.myCall({ name: 'Alice' }, 'Hi')); // "Hi, Alice"
```

### Challenge 2: Implement apply Polyfill
```js
Function.prototype.myApply = function(context = globalThis, args = []) {
  const sym = Symbol();
  context[sym] = this;
  const result = context[sym](...args);
  delete context[sym];
  return result;
};
```

### Challenge 3: Implement bind Polyfill
```js
Function.prototype.myBind = function(context, ...args) {
  const fn = this;
  const boundFn = function(...moreArgs) {
    const isNew = this instanceof boundFn;
    return fn.apply(isNew ? this : context, [...args, ...moreArgs]);
  };
  boundFn.prototype = Object.create(fn.prototype);
  return boundFn;
};
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Multiple bind changes `this` | Only first bind matters |
| call/apply works on arrow functions | Doesn't change arrow's `this` |
| Forgetting to delete temp property | Can cause memory/property issues |
| Not handling `new` in bind polyfill | Constructor calls fail |

---

## 🔗 What's Next
**Day 7**: Callbacks, Callback Hell, Promises
