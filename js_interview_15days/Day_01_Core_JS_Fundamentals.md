# 🔥 Day 1: Core JavaScript Fundamentals

> **Goal**: Master `var` vs `let` vs `const`, Execution Context, and Call Stack - the foundation of all JS interviews.

---

## 📋 Daily Study Checklist

- [ ] Read theory section (30 min)
- [ ] Complete all coding exercises (45 min)
- [ ] Answer all 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. `var` vs `let` vs `const`

#### `var` - The Old Way
```js
var x = 10;
var x = 20; // ✅ Re-declaration allowed
x = 30;     // ✅ Re-assignment allowed
```

**Key Characteristics:**
- **Function-scoped**: Only respects function boundaries, NOT block `{}`
- **Hoisted**: Declaration moves to top, initialized as `undefined`
- **Re-declarable**: Can declare same variable multiple times
- **Global object property**: `var x` in global scope creates `window.x`

```js
// var is function-scoped, not block-scoped
if (true) {
  var name = "JavaScript";
}
console.log(name); // "JavaScript" ✅ - var leaks out of block!

// Compare with function scope
function test() {
  var secret = "hidden";
}
console.log(secret); // ❌ ReferenceError - var respects function boundary
```

#### `let` - The Modern Way
```js
let y = 10;
// let y = 20; // ❌ SyntaxError: Already declared
y = 30;        // ✅ Re-assignment allowed
```

**Key Characteristics:**
- **Block-scoped**: Respects `{}` boundaries
- **Hoisted but NOT initialized**: Lives in TDZ until declaration
- **NOT re-declarable**: Cannot declare twice in same scope
- **NOT a global object property**: `let x` doesn't create `window.x`

```js
if (true) {
  let age = 25;
  console.log(age); // 25
}
console.log(age); // ❌ ReferenceError - let stays inside block!
```

#### `const` - Constants
```js
const PI = 3.14159;
// PI = 3.14; // ❌ TypeError: Assignment to constant
// const PI = 3; // ❌ SyntaxError: Already declared
```

**Key Characteristics:**
- Same as `let` (block-scoped, TDZ, not re-declarable)
- **MUST be initialized** at declaration
- **Cannot be re-assigned** (but objects/arrays can be mutated!)

```js
const user = { name: "Bitu" };
user.name = "New Name"; // ✅ Mutation is allowed!
user = {};              // ❌ Re-assignment is NOT allowed

const arr = [1, 2, 3];
arr.push(4);    // ✅ [1, 2, 3, 4] - Mutation allowed
arr = [5, 6];   // ❌ TypeError - Re-assignment not allowed
```

### 💡 Quick Comparison Table

| Feature | `var` | `let` | `const` |
|---------|-------|-------|---------|
| Scope | Function | Block | Block |
| Hoisting | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Re-declaration | ✅ Yes | ❌ No | ❌ No |
| Re-assignment | ✅ Yes | ✅ Yes | ❌ No |
| Must Initialize | ❌ No | ❌ No | ✅ Yes |
| Global Object | ✅ Yes | ❌ No | ❌ No |

---

### 2. Execution Context

**Definition**: An Execution Context is an environment where JavaScript code is evaluated and executed. Think of it as a "box" that holds all the information needed to run a piece of code.

#### Types of Execution Context

1. **Global Execution Context (GEC)**
   - Created when JS file first runs
   - Only ONE per program
   - Creates: `window` object (browser) / `global` (Node.js)
   - Sets `this` to global object

2. **Function Execution Context (FEC)**
   - Created when a function is **called** (not declared!)
   - Each function call creates a NEW context
   - Has access to `arguments` object

3. **Eval Execution Context** (rarely used, ignore for interviews)

#### Two Phases of Execution Context

```js
var name = "JavaScript";

function greet() {
  console.log("Hello " + name);
}

greet();
```

**Phase 1: Creation Phase (Memory Allocation)**
```
Memory:
┌─────────────────────────────┐
│ name: undefined             │  ← var hoisted with undefined
│ greet: function() {...}     │  ← entire function stored
└─────────────────────────────┘
```

**Phase 2: Execution Phase (Code Runs)**
```
1. name = "JavaScript"   ← value assigned
2. greet() called        ← new execution context created
3. console.log runs      ← outputs "Hello JavaScript"
```

#### Visualization

```
┌──────────────────────────────────────┐
│         GLOBAL EXECUTION CONTEXT      │
│  ┌──────────────────────────────────┐ │
│  │ Variable Environment:            │ │
│  │   - name: "JavaScript"           │ │
│  │   - greet: fn()                  │ │
│  ├──────────────────────────────────┤ │
│  │ this: window (browser)           │ │
│  └──────────────────────────────────┘ │
│                                        │
│  ┌──────────────────────────────────┐ │
│  │    FUNCTION EXECUTION CONTEXT    │ │
│  │    (created when greet() called) │ │
│  │  ┌────────────────────────────┐  │ │
│  │  │ Variable Environment:      │  │ │
│  │  │   (local variables)        │  │ │
│  │  ├────────────────────────────┤  │ │
│  │  │ Outer Reference: Global    │  │ │
│  │  ├────────────────────────────┤  │ │
│  │  │ this: window               │  │ │
│  │  └────────────────────────────┘  │ │
│  └──────────────────────────────────┘ │
└──────────────────────────────────────┘
```

---

### 3. Call Stack

**Definition**: The Call Stack is a data structure (LIFO - Last In, First Out) that tracks the execution of function calls.

#### How It Works

```js
function first() {
  console.log("First");
  second();
  console.log("First ends");
}

function second() {
  console.log("Second");
  third();
}

function third() {
  console.log("Third");
}

first();
```

**Call Stack Visualization:**

```
Step 1: first() called
┌─────────────┐
│   first()   │
├─────────────┤
│   main()    │  ← Global context
└─────────────┘

Step 2: second() called from first()
┌─────────────┐
│  second()   │
├─────────────┤
│   first()   │
├─────────────┤
│   main()    │
└─────────────┘

Step 3: third() called from second()
┌─────────────┐
│   third()   │  ← Top of stack
├─────────────┤
│  second()   │
├─────────────┤
│   first()   │
├─────────────┤
│   main()    │
└─────────────┘

Step 4: third() completes, popped off
┌─────────────┐
│  second()   │
├─────────────┤
│   first()   │
├─────────────┤
│   main()    │
└─────────────┘

...and so on until stack is empty
```

**Output:**
```
First
Second
Third
First ends
```

#### Stack Overflow Example

```js
function recursive() {
  recursive(); // No base case!
}
recursive(); // ❌ RangeError: Maximum call stack size exceeded
```

---

### 4. Scope Chain

When a variable is accessed, JS looks for it in this order:
1. Current scope
2. Parent scope
3. Grandparent scope
4. ... up to Global scope
5. If not found → `ReferenceError`

```js
const global = "I'm global";

function outer() {
  const outerVar = "I'm outer";
  
  function inner() {
    const innerVar = "I'm inner";
    console.log(innerVar);  // Found in current scope
    console.log(outerVar);  // Found in parent scope
    console.log(global);    // Found in global scope
  }
  
  inner();
}

outer();
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

#### Q1: What is the difference between `var`, `let`, and `const`?
**Answer:**
- **`var`**: Function-scoped, hoisted with `undefined`, can be re-declared and re-assigned
- **`let`**: Block-scoped, hoisted but in TDZ, cannot be re-declared, can be re-assigned
- **`const`**: Block-scoped, hoisted but in TDZ, cannot be re-declared or re-assigned (but objects can be mutated)

---

#### Q2: What is an Execution Context?
**Answer:**
An Execution Context is the environment where JavaScript code is evaluated and executed. It contains:
1. Variable Environment (variables, functions)
2. Scope Chain (reference to outer scopes)
3. `this` binding

There are two types: Global Execution Context (one per program) and Function Execution Context (created per function call).

---

#### Q3: What is the Call Stack?
**Answer:**
The Call Stack is a LIFO (Last In, First Out) data structure that tracks function execution. When a function is called, it's pushed onto the stack. When it returns, it's popped off. This is how JS knows where to return after a function completes.

---

#### Q4: Why does `var` leak out of blocks?
**Answer:**
```js
if (true) {
  var x = 10;
}
console.log(x); // 10
```
Because `var` is **function-scoped**, not block-scoped. It only respects function boundaries, not `if`, `for`, or `while` blocks. This was a design decision in early JavaScript.

---

#### Q5: Can you re-declare a variable with `let` in the same scope?
**Answer:**
No. This will throw a `SyntaxError`:
```js
let x = 10;
let x = 20; // ❌ SyntaxError: Identifier 'x' has already been declared
```
However, you can declare the same name in a nested scope (shadowing).

---

#### Q6: What happens when you declare `const` without initialization?
**Answer:**
```js
const x; // ❌ SyntaxError: Missing initializer in const declaration
```
`const` requires immediate initialization because it cannot be assigned later.

---

#### Q7: Does `const` mean the value is immutable?
**Answer:**
No! `const` only prevents **re-assignment** of the variable. Objects and arrays declared with `const` can still be mutated:
```js
const arr = [1, 2, 3];
arr.push(4);      // ✅ Works! arr is now [1, 2, 3, 4]
arr = [5, 6, 7];  // ❌ TypeError: Assignment to constant
```

---

#### Q8: What are the two phases of Execution Context?
**Answer:**
1. **Creation Phase**: Memory is allocated. `var` variables are hoisted with `undefined`, functions are stored entirely.
2. **Execution Phase**: Code runs line by line, values are assigned to variables.

---

#### Q9: What causes a Stack Overflow?
**Answer:**
A Stack Overflow occurs when the Call Stack exceeds its maximum size, typically due to infinite recursion:
```js
function loop() {
  loop(); // No base case
}
loop(); // RangeError: Maximum call stack size exceeded
```

---

#### Q10: What is the Scope Chain?
**Answer:**
The Scope Chain is the order in which JavaScript looks for variables. It starts from the current scope and moves outward to parent scopes until reaching the global scope. If the variable isn't found, a `ReferenceError` is thrown.

---

### Medium/Hard (10 Questions)

#### Q11: Predict the output and explain:
```js
console.log(a);
console.log(b);
var a = 1;
let b = 2;
```
**Answer:**
```
undefined
ReferenceError: Cannot access 'b' before initialization
```
- `var a` is hoisted and initialized with `undefined`
- `let b` is hoisted but stays in TDZ (Temporal Dead Zone) until the declaration line

---

#### Q12: What will this print?
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
```
**Answer:**
```
3
3
3
```
**Why?** `var` is function-scoped. By the time `setTimeout` callbacks run, the loop has finished and `i` is `3`. All three callbacks share the same `i`.

**Fix with `let`:**
```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 0, 1, 2
```

---

#### Q13: Explain this output:
```js
var x = 1;
function foo() {
  console.log(x);
  var x = 2;
}
foo();
```
**Answer:**
```
undefined
```
**Why?** Inside `foo`, `var x = 2` is hoisted. During creation phase, local `x` is set to `undefined`. The function's local `x` shadows the global `x`, so it prints `undefined` (not `1`).

---

#### Q14: What's the difference between these?
```js
// Version 1
var a = 1;

// Version 2
b = 1;
```
**Answer:**
- `var a = 1`: Creates a proper variable declaration that's hoisted
- `b = 1`: Creates a property on the global object without `var`/`let`/`const`. In strict mode, this throws a `ReferenceError`
```js
"use strict";
c = 1; // ❌ ReferenceError: c is not defined
```

---

#### Q15: What will happen?
```js
let x = 10;
{
  console.log(x);
  let x = 20;
}
```
**Answer:**
```
ReferenceError: Cannot access 'x' before initialization
```
**Why?** The inner `let x` creates a new variable in the block scope that shadows the outer `x`. But since we try to access it before its declaration, it's in the TDZ.

---

#### Q16: Explain the Call Stack with this code:
```js
function a() {
  console.log("a start");
  b();
  console.log("a end");
}
function b() {
  console.log("b");
}
console.log("start");
a();
console.log("end");
```
**Answer:**
```
start
a start
b
a end
end
```

Call Stack progression:
1. `main()` → prints "start"
2. Push `a()` → prints "a start"
3. Push `b()` → prints "b"
4. Pop `b()` → returns to `a()`
5. Continue `a()` → prints "a end"
6. Pop `a()` → returns to main
7. Continue main → prints "end"

---

#### Q17: Is this valid? Why or why not?
```js
const person = { name: "Bitu" };
Object.freeze(person);
person.name = "New";
console.log(person.name);
```
**Answer:**
```
"Bitu"
```
`Object.freeze()` makes the object immutable. The assignment `person.name = "New"` silently fails (or throws in strict mode). In regular mode, it's ignored.

---

#### Q18: What's wrong with this code?
```js
function createFunctions() {
  var result = [];
  for (var i = 0; i < 3; i++) {
    result.push(function() { return i; });
  }
  return result;
}
var funcs = createFunctions();
console.log(funcs[0]()); // ?
console.log(funcs[1]()); // ?
console.log(funcs[2]()); // ?
```
**Answer:**
```
3
3
3
```
All functions reference the same `i` (due to `var` being function-scoped). When called, `i` is already `3`.

**Fix:**
```js
for (let i = 0; i < 3; i++) { ... } // Each iteration has its own i
```

---

#### Q19: Explain what happens here:
```js
console.log(typeof foo);
console.log(typeof bar);

var foo = "hello";
function bar() {}
```
**Answer:**
```
undefined
function
```
- `var foo` is hoisted with value `undefined`
- `function bar()` is fully hoisted (entire function definition)

---

#### Q20: What is the output?
```js
var a = 1;
function outer() {
  var a = 2;
  function inner() {
    console.log(a);
  }
  return inner;
}
var fn = outer();
fn();
```
**Answer:**
```
2
```
**Why?** This is a closure. `inner` captures the variable `a` from its lexical scope (where it was defined), which is `outer()`. Even after `outer()` returns, `inner` still has access to `a = 2`.

---

## 💻 Practical Coding Challenges

### Challenge 1: Scope Detective
Predict the output without running:
```js
var x = 10;
function test() {
  console.log(x);
  var x = 20;
  console.log(x);
}
test();
console.log(x);
```

<details>
<summary>Solution</summary>

```
undefined
20
10
```

**Explanation:**
1. Inside `test()`, `var x = 20` is hoisted → local `x = undefined`
2. First `console.log(x)` prints `undefined` (local shadowing)
3. `x = 20` assigns value
4. Second `console.log(x)` prints `20`
5. Outside, global `x` is still `10`
</details>

---

### Challenge 2: Fix the Loop
Make this code print 0, 1, 2 (three different ways):
```js
for (var i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i);
  }, 100);
}
```

<details>
<summary>Solution</summary>

**Method 1: Use `let`**
```js
for (let i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i);
  }, 100);
}
```

**Method 2: IIFE (Immediately Invoked Function Expression)**
```js
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(function() {
      console.log(j);
    }, 100);
  })(i);
}
```

**Method 3: `setTimeout` third parameter**
```js
for (var i = 0; i < 3; i++) {
  setTimeout(function(j) {
    console.log(j);
  }, 100, i);
}
```
</details>

---

### Challenge 3: Call Stack Trace
Draw the Call Stack for each step:
```js
function multiply(a, b) {
  return a * b;
}

function square(n) {
  return multiply(n, n);
}

console.log(square(5));
```

<details>
<summary>Solution</summary>

```
Step 1: main() on stack
┌─────────────┐
│   main()    │
└─────────────┘

Step 2: square(5) called
┌─────────────┐
│  square(5)  │
├─────────────┤
│   main()    │
└─────────────┘

Step 3: multiply(5, 5) called inside square
┌───────────────┐
│ multiply(5,5) │
├───────────────┤
│   square(5)   │
├───────────────┤
│    main()     │
└───────────────┘

Step 4: multiply returns 25, popped
┌─────────────┐
│  square(5)  │
├─────────────┤
│   main()    │
└─────────────┘

Step 5: square returns 25, popped
┌─────────────┐
│   main()    │
└─────────────┘

Step 6: console.log(25), main completes
(stack empty)
```
</details>

---

### Challenge 4: Const Mutation
What will happen?
```js
const config = {
  api: "https://api.example.com",
  version: 1
};

// Task: Try to:
// 1. Change version to 2
// 2. Add a new property "timeout"
// 3. Reassign config to a new object
```

<details>
<summary>Solution</summary>

```js
const config = {
  api: "https://api.example.com",
  version: 1
};

// 1. ✅ This works - mutation allowed
config.version = 2;

// 2. ✅ This works - adding properties allowed
config.timeout = 5000;

// 3. ❌ This fails - reassignment not allowed
config = { api: "new" }; // TypeError: Assignment to constant variable

console.log(config);
// { api: "https://api.example.com", version: 2, timeout: 5000 }
```
</details>

---

## ⚠️ Common Mistakes & Misconceptions

| Misconception | Reality |
|---------------|---------|
| "`let` is not hoisted" | `let` IS hoisted, but stays in TDZ |
| "`const` makes values immutable" | Only prevents reassignment; objects can still be mutated |
| "Inner function can't access outer variables" | It can - that's closure! |
| "`var` inside `if` stays inside `if`" | No! `var` leaks out of blocks |
| "Call Stack and Execution Context are same" | Call Stack contains execution contexts |

---

## 🔗 What's Next

**Day 2: Hoisting, TDZ & Strict Mode**
- Deep dive into hoisting mechanism
- Temporal Dead Zone explained
- Why and when to use strict mode
- Block scoping in detail

---

> 💡 **Pro Tip**: When answering interview questions, always explain **WHY** something happens, not just **WHAT** happens. Show your understanding of the underlying mechanism!
