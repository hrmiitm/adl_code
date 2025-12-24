# 🔥 Day 4: Closures Advanced

> **Goal**: Master advanced closure patterns, memory behavior, and common interview traps.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Closures in Loops - The Classic Problem

```js
// ❌ Problem: var shares same binding
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 3, 3, 3

// ✅ Solution 1: Use let (block-scoped)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 0, 1, 2

// ✅ Solution 2: IIFE
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 100);
  })(i);
}

// ✅ Solution 3: bind/setTimeout param
for (var i = 0; i < 3; i++) {
  setTimeout(console.log, 100, i);
}
```

**Why `let` works**: Each loop iteration creates a NEW binding. With `var`, all iterations share the same variable.

---

### 2. Closure Memory Behavior

```js
function outer() {
  const bigData = new Array(1000000).fill('x');
  const smallData = 'small';
  
  return function inner() {
    return smallData; // Only uses smallData
  };
}
const fn = outer();
// bigData should be garbage collected (modern engines optimize)
// smallData is retained due to closure
```

**Memory Rules:**
1. Closures keep references, not copies
2. Modern engines optimize unused closed-over variables
3. Circular references with DOM can cause leaks

---

### 3. Memory Leaks with Closures

```js
// ❌ Potential leak: event listeners
function setupHandler() {
  const hugeData = new Array(1000000);
  
  document.getElementById('btn').addEventListener('click', () => {
    console.log(hugeData.length); // hugeData never released!
  });
}

// ✅ Fix: Remove listener when done
function setupHandler() {
  const hugeData = new Array(1000000);
  
  const handler = () => console.log(hugeData.length);
  const btn = document.getElementById('btn');
  btn.addEventListener('click', handler);
  
  // Later: btn.removeEventListener('click', handler);
}
```

---

### 4. Practical Closure Patterns

#### Debounce
```js
function debounce(fn, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

const search = debounce((q) => console.log('Searching:', q), 300);
// Only executes 300ms after last call
```

#### Throttle
```js
function throttle(fn, limit) {
  let inThrottle = false;
  return function(...args) {
    if (inThrottle) return;
    fn.apply(this, args);
    inThrottle = true;
    setTimeout(() => inThrottle = false, limit);
  };
}
```

#### Private State (Module Pattern)
```js
const userModule = (function() {
  let users = [];
  
  return {
    add(user) { users.push(user); },
    getAll() { return [...users]; }, // Return copy
    count() { return users.length; }
  };
})();

userModule.add({ name: 'Alice' });
console.log(userModule.count()); // 1
console.log(userModule.users);   // undefined (private!)
```

---

### 5. Currying with Closures

```js
// Basic curry
const add = a => b => c => a + b + c;
console.log(add(1)(2)(3)); // 6

// Practical curry
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}

const sum = (a, b, c) => a + b + c;
const curriedSum = curry(sum);
console.log(curriedSum(1)(2)(3));     // 6
console.log(curriedSum(1, 2)(3));     // 6
console.log(curriedSum(1)(2, 3));     // 6
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: Why do closures in loops with `var` share the same value?**
`var` is function-scoped, so all iterations reference the same variable. By the time callbacks run, the loop has finished.

**Q2: How does `let` fix the loop closure problem?**
`let` is block-scoped, creating a new binding for each iteration. Each closure captures its own `i`.

**Q3: Do closures copy variables or reference them?**
Reference. Closures see the current value of the variable, not the value when the closure was created.

**Q4: When should closed-over variables be garbage collected?**
When no closure references them anymore. Modern engines optimize by not retaining unused variables.

**Q5: What is currying?**
Transforming a function with multiple arguments into a sequence of functions, each taking one argument.

**Q6: What is debounce?**
Delays function execution until N ms after the LAST call. Good for search input, resize events.

**Q7: What is throttle?**
Limits function execution to once per N ms. Good for scroll events, rate limiting.

**Q8: What is the Module Pattern?**
Using IIFE and closures to create private state with a public API.

**Q9: Can you modify a closed-over variable?**
Yes! Closures capture the variable itself, not just its value. Changes reflect in the closure.

**Q10: What's partial application?**
Pre-filling some arguments of a function to create a new function. Related to currying.

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
function outer() {
  let x = 10;
  return { get: () => x, set: (v) => x = v };
}
const obj = outer();
obj.set(20);
console.log(obj.get());
```
**Answer**: `20`. Both methods share the same closure over `x`.

**Q12: Output?**
```js
const funcs = [1, 2, 3].map(i => () => i);
console.log(funcs.map(f => f()));
```
**Answer**: `[1, 2, 3]`. `map` callback creates new scope for each `i`.

**Q13: Implement memoize:**
```js
function memoize(fn) {
  const cache = {};
  return function(arg) {
    if (arg in cache) return cache[arg];
    return cache[arg] = fn(arg);
  };
}
```

**Q14: Output?**
```js
for (var i = 0; i < 3; i++) {
  setTimeout(console.log.bind(null, i), 100);
}
```
**Answer**: `0, 1, 2`. `bind` captures current value of `i`.

**Q15: Output?**
```js
let x = 1;
function a() {
  let x = 2;
  b();
}
function b() {
  console.log(x);
}
a();
```
**Answer**: `1`. `b` uses lexical scope (where defined), not dynamic scope (where called).

**Q16: Create a function that tracks how many times it's been called:**
```js
function trackCalls(fn) {
  let count = 0;
  const tracked = function(...args) {
    count++;
    return fn.apply(this, args);
  };
  tracked.getCount = () => count;
  return tracked;
}
```

**Q17: Fix memory leak:**
```js
function problemFunction() {
  const big = new Array(1000000);
  return () => big; // Keeps big forever
}
// Fix: Return only what's needed, or set big = null after use
```

**Q18: Implement once (handles return value):**
```js
function once(fn) {
  let called = false, result;
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
```

**Q19: Output?**
```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1(), c1(), c2());
```
**Answer**: `1, 2, 1`. Each call to `makeCounter` creates separate closure.

**Q20: Output?**
```js
const add = (a) => (b) => (c) => a + b + c;
const add5 = add(5);
const add5and10 = add5(10);
console.log(add5and10(15));
```
**Answer**: `30` (5 + 10 + 15). Each call returns new function with captured value.

---

## 💻 Practical Challenges

### Challenge 1: Implement Debounce with Immediate Option
```js
function debounce(fn, delay, immediate = false) {
  let timeoutId;
  return function(...args) {
    const callNow = immediate && !timeoutId;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) fn.apply(this, args);
    }, delay);
    if (callNow) fn.apply(this, args);
  };
}
```

### Challenge 2: Create Private Class Fields
```js
function Person(name) {
  let _age = 0; // Private
  
  this.name = name;
  this.birthday = function() { _age++; };
  this.getAge = function() { return _age; };
}

const p = new Person('Alice');
p.birthday();
console.log(p.getAge()); // 1
console.log(p._age);      // undefined
```

### Challenge 3: Compose Functions
```js
function compose(...fns) {
  return function(initial) {
    return fns.reduceRight((acc, fn) => fn(acc), initial);
  };
}

const addOne = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

const compute = compose(addOne, double, square);
console.log(compute(2)); // ((2^2) * 2) + 1 = 9
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Using `var` in loops with callbacks | Use `let` or IIFE |
| Thinking closures copy values | They capture references |
| Not cleaning up event listeners | Can cause memory leaks |
| Overusing closures for everything | Use classes when appropriate |

---

## 🔗 What's Next
**Day 5**: `this` Keyword Deep Dive
