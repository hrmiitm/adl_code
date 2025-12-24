# 🔥 Day 3: Lexical Scope & Closures Basics

> **Goal**: Understand lexical scoping and master closure fundamentals - one of the most asked interview topics.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Lexical Scope (Static Scope)

**Definition**: Lexical scope means a function's scope is determined by WHERE it's defined, not where it's called.

```js
const outerVar = "I'm outside!";

function outer() {
  const innerVar = "I'm inside!";
  
  function inner() {
    console.log(outerVar); // ✅ Can access
    console.log(innerVar); // ✅ Can access
  }
  
  return inner;
}

const fn = outer();
fn(); // Works even though outer() finished!
```

#### Scope Chain Visualization
```
Global Scope
├── outerVar: "I'm outside!"
└── outer()
    ├── innerVar: "I'm inside!"
    └── inner()
        └── (looks up chain for variables)
```

---

### 2. What is a Closure?

**Definition**: A closure is a function that remembers the variables from its lexical scope even when executed outside that scope.

```js
function createCounter() {
  let count = 0; // This variable is "enclosed"
  
  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

**Why does this work?**
- `count` is in `createCounter`'s scope
- The returned function forms a closure over `count`
- Even after `createCounter` returns, the inner function still has access to `count`

#### Closure Memory Model
```
┌─────────────────────────────────┐
│ createCounter's Execution       │
│ ┌─────────────────────────────┐ │
│ │ count: 0 → 1 → 2 → 3        │ │  ← Preserved in memory
│ └─────────────────────────────┘ │
│                                 │
│ return function() { count++ }   │  ← Has reference to count
└─────────────────────────────────┘
```

---

### 3. Closure Use Cases

#### 1. Data Privacy / Encapsulation
```js
function createBankAccount(initialBalance) {
  let balance = initialBalance; // Private!
  
  return {
    deposit(amount) { balance += amount; },
    withdraw(amount) { 
      if (amount <= balance) balance -= amount;
    },
    getBalance() { return balance; }
  };
}

const account = createBankAccount(100);
account.deposit(50);
console.log(account.getBalance()); // 150
console.log(account.balance);      // undefined - truly private!
```

#### 2. Function Factories
```js
function multiply(x) {
  return function(y) {
    return x * y;
  };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
```

#### 3. Memoization
```js
function memoize(fn) {
  const cache = {}; // Closure over cache
  
  return function(arg) {
    if (cache[arg]) return cache[arg];
    const result = fn(arg);
    cache[arg] = result;
    return result;
  };
}

const expensiveSquare = memoize(x => { 
  console.log("Computing...");
  return x * x; 
});

expensiveSquare(5); // "Computing..." → 25
expensiveSquare(5); // 25 (cached, no "Computing...")
```

---

### 4. IIFE (Immediately Invoked Function Expression)

```js
// Classic IIFE
(function() {
  const secret = "hidden";
  console.log(secret);
})();

// console.log(secret); // ReferenceError

// IIFE with return value
const result = (function() {
  return 42;
})();
console.log(result); // 42

// Module pattern using IIFE
const calculator = (function() {
  let result = 0;
  
  return {
    add(x) { result += x; return this; },
    subtract(x) { result -= x; return this; },
    getResult() { return result; }
  };
})();

calculator.add(5).subtract(2);
console.log(calculator.getResult()); // 3
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is lexical scope?**
Lexical scope means scope is determined by WHERE code is written, not where it's called. A function can access variables from its containing scope.

**Q2: What is a closure?**
A closure is a function that retains access to its lexical scope's variables even after the outer function has returned.

**Q3: Why are closures useful?**
Data privacy, function factories, memoization, maintaining state in callbacks, module pattern.

**Q4: What is the scope chain?**
The order JS searches for variables: current scope → parent scope → ... → global scope.

**Q5: What is an IIFE?**
Immediately Invoked Function Expression - a function that runs right after being defined: `(function(){})()`.

**Q6: How do closures enable data privacy?**
Variables in the outer function are only accessible through the returned functions, not directly.

**Q7: Can closures access variables after outer function returns?**
Yes! That's the core feature of closures. The inner function keeps a reference to the outer scope.

**Q8: What's the difference between scope and closure?**
Scope defines variable accessibility. Closure is a function + its lexical environment preserved after execution.

**Q9: Do arrow functions form closures?**
Yes. Arrow functions form closures just like regular functions.

**Q10: What happens to closed-over variables when outer function re-runs?**
Each call creates a NEW closure with its own variables. They don't share state.

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
function outer() {
  var x = 10;
  function inner() { console.log(x); }
  x = 20;
  return inner;
}
outer()();
```
**Answer**: `20`. Closure captures reference to `x`, not its value at creation time.

**Q12: Output?**
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
```
**Answer**: `3, 3, 3`. All callbacks share same `i`. Use `let` to fix.

**Q13: Create a function that can only be called once:**
```js
function once(fn) {
  let called = false;
  return function(...args) {
    if (called) return;
    called = true;
    return fn(...args);
  };
}
```

**Q14: Output?**
```js
const funcs = [];
for (var i = 0; i < 3; i++) {
  funcs.push(function() { return i; });
}
console.log(funcs[0](), funcs[1](), funcs[2]());
```
**Answer**: `3, 3, 3`. Fix with `let` or IIFE.

**Q15: Explain this counter:**
```js
const counter = (function() {
  let count = 0;
  return { inc() { return ++count; }, dec() { return --count; } };
})();
```
**Answer**: Module pattern. `count` is private, only accessible via `inc()`/`dec()`.

**Q16: Output?**
```js
function createFns() {
  let fns = [];
  for (let i = 0; i < 3; i++) {
    fns.push(() => i);
  }
  return fns;
}
console.log(createFns().map(f => f()));
```
**Answer**: `[0, 1, 2]`. `let` creates new binding per iteration.

**Q17: Create private variable without closure:**
**Answer**: Not possible in classic JS! Closures are THE way for privacy. (ES2022 has `#private`).

**Q18: Output?**
```js
let x = 1;
function outer() {
  let x = 2;
  return () => x;
}
console.log(outer()());
```
**Answer**: `2`. Closure captures lexical scope where function was defined.

**Q19: Memory implication of closures?**
**Answer**: Closed-over variables aren't garbage collected while closure exists. Can cause memory leaks if closures persist unnecessarily.

**Q20: Fix this:**
```js
function makeAdders() {
  var adders = [];
  for (var i = 1; i <= 3; i++) {
    adders.push(function(x) { return x + i; });
  }
  return adders;
}
console.log(makeAdders()[0](5)); // Expected: 6, Actual: ?
```
**Answer**: Returns `9` (5+4). Fix with `let i` or IIFE: `(function(j) { adders.push(x => x + j); })(i)`.

---

## 💻 Practical Challenges

### Challenge 1: Counter with Reset
```js
function createCounter() {
  // Implement: inc(), dec(), reset(), getCount()
}
```
<details><summary>Solution</summary>

```js
function createCounter(initial = 0) {
  let count = initial;
  return {
    inc() { return ++count; },
    dec() { return --count; },
    reset() { count = initial; return count; },
    getCount() { return count; }
  };
}
```
</details>

### Challenge 2: Once Function
```js
function once(fn) {
  // Make fn callable only once
}
```
<details><summary>Solution</summary>

```js
function once(fn) {
  let called = false, result;
  return function(...args) {
    if (called) return result;
    called = true;
    result = fn.apply(this, args);
    return result;
  };
}
```
</details>

### Challenge 3: Simple Curry
```js
function curry(fn) {
  // curry(add)(1)(2) should return 3
}
```
<details><summary>Solution</summary>

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
}
const add = (a, b) => a + b;
console.log(curry(add)(1)(2)); // 3
```
</details>

---

## ⚠️ Common Mistakes

| Misconception | Reality |
|---------------|---------|
| Closures copy values | They capture references |
| Closures are complex | Just functions + their scope |
| `var` in loops creates separate closures | No, same variable shared |
| Closures always cause memory leaks | Only if references aren't released |

---

## 🔗 What's Next
**Day 4**: Closures Advanced - Memory, Loops, Real Use Cases
