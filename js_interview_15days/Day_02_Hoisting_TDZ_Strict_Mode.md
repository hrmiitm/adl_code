# 🔥 Day 2: Hoisting, TDZ & Strict Mode

> **Goal**: Master JavaScript's hoisting mechanism, TDZ, and strict mode.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Hoisting - The Complete Picture

**Definition**: Hoisting moves declarations to the top of their scope during compilation.

| Declaration | Hoisted? | Initial Value |
|-------------|----------|---------------|
| `var` | ✅ Yes | `undefined` |
| `let` | ✅ Yes | ❌ TDZ |
| `const` | ✅ Yes | ❌ TDZ |
| `function` declaration | ✅ Yes | Full function |
| `function` expression | ✅ Partial | `undefined` |

```js
console.log(name);  // undefined
console.log(greet); // [Function: greet]
// console.log(age); // ReferenceError

var name = "JavaScript";
let age = 25;
function greet() { return "Hello!"; }
```

#### Function Declaration vs Expression
```js
sayHello(); // ✅ "Hello"
function sayHello() { console.log("Hello"); }

sayBye(); // ❌ TypeError: sayBye is not a function
var sayBye = function() { console.log("Bye"); };
```

---

### 2. Temporal Dead Zone (TDZ)

**Definition**: TDZ is the time between entering scope and variable initialization.

```js
// ─── TDZ starts ───
console.log(x); // ❌ ReferenceError
let x = 10;     // TDZ ends
// ─── TDZ ends ───
console.log(x); // ✅ 10
```

#### TDZ is Per-Scope
```js
let x = "outer";
function test() {
  console.log(x); // ReferenceError (not "outer"!)
  let x = "inner"; // Inner x shadows outer
}
```

#### TDZ with typeof
```js
console.log(typeof nonExistent); // "undefined" (safe)
console.log(typeof tdz);         // ReferenceError!
let tdz = 10;
```

---

### 3. Strict Mode

Enable with `"use strict";` at script or function top.

#### Key Differences

**1. No Accidental Globals**
```js
"use strict";
mistake = "Error!"; // ❌ ReferenceError
```

**2. Duplicate Parameters Forbidden**
```js
"use strict";
function sum(a, a, c) { } // ❌ SyntaxError
```

**3. `this` is `undefined` in Functions**
```js
"use strict";
function showThis() {
  console.log(this); // undefined (not window!)
}
```

**4. eval Creates Its Own Scope**
```js
"use strict";
eval("var x = 10");
console.log(x); // ReferenceError
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is hoisting?**
Hoisting moves declarations to scope top. `var` gets `undefined`, `let/const` stay in TDZ, functions get full body.

**Q2: Why is `let` "not hoisted" even though it is?**
`let` IS hoisted but remains in TDZ until declaration. Accessing before declaration throws ReferenceError.

**Q3: What is the Temporal Dead Zone?**
TDZ is the period between scope entry and variable initialization. Accessing variables in TDZ throws ReferenceError.

**Q4: Does function expression get hoisted?**
Only the variable is hoisted with `undefined`, not the function. Calling it before assignment throws TypeError.

**Q5: What does strict mode do?**
Throws errors for silent mistakes, makes `this` undefined in functions, creates eval's own scope, prohibits duplicate params.

**Q6: How to enable strict mode?**
Add `"use strict";` at file or function start. ES6 modules are automatically strict.

**Q7: What happens to `this` in strict mode?**
In regular function calls, `this` is `undefined` instead of global object.

**Q8: Are `let` and `const` hoisted?**
Yes, but not initialized. They exist in TDZ until declaration line.

**Q9: Difference between TDZ and var hoisting?**
`var`: hoisted + initialized with `undefined`, accessible. `let/const`: hoisted + not initialized, throws error.

**Q10: Why was strict mode introduced?**
To catch errors, prevent unsafe actions, disable confusing features, enable optimizations.

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
var x = 1;
function foo() {
  console.log(x);
  if (false) { var x = 2; }
}
foo();
```
**Answer**: `undefined`. Even in `if(false)`, `var x` is hoisted, shadowing global x.

**Q12: Output?**
```js
let x = 1;
{ console.log(x); let x = 2; }
```
**Answer**: ReferenceError. Inner `let x` shadows outer, but accessed in TDZ.

**Q13: Output?**
```js
console.log(typeof foo);
console.log(typeof bar);
function foo() {}
var bar = function() {};
```
**Answer**: `"function"`, `"undefined"`. Declaration fully hoisted, expression only variable.

**Q14: Valid strict mode?**
```js
"use strict";
var obj = { a: 1, a: 2 };
console.log(obj.a);
```
**Answer**: `2`. Duplicate object properties allowed (ES6+), only duplicate params are errors.

**Q15: Output?**
```js
"use strict";
function test() { console.log(this); }
test.call(null);
```
**Answer**: `null`. Strict mode passes exact value; non-strict would use global object.

**Q16: Output?**
```js
function foo() {
  function bar() { return 1; }
  return bar();
  function bar() { return 2; }
}
console.log(foo());
```
**Answer**: `2`. Both declarations hoisted, second overwrites first.

**Q17: Fix to print 0,1,2,3,4:**
```js
for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), i * 1000);
}
```
**Answer**: Use `let i` or IIFE or setTimeout's third param.

**Q18: Output in strict mode?**
```js
"use strict";
eval("var x = 20;");
console.log(x);
```
**Answer**: ReferenceError. Strict eval creates own scope.

**Q19: Output?**
```js
const x = 1;
{ console.log(x); const x = 2; }
```
**Answer**: ReferenceError. Inner const shadows outer, accessed in TDZ.

**Q20: Output?**
```js
console.log(foo);
var foo = 10;
function foo() {}
```
**Answer**: `[Function: foo]`. Function hoisting takes precedence over var.

---

## 💻 Practical Challenges

### Challenge 1: Hoisting Puzzle
```js
function test() {
  console.log(a);
  console.log(foo());
  var a = 1;
  function foo() { return 2; }
}
test();
```
**Answer**: `undefined`, `2`

### Challenge 2: TDZ Detective
```js
function f() { console.log(y); }
let y = 20;
f(); // ?

function g() { console.log(z); }
g(); // ?
let z = 30;
```
**Answer**: First prints `20` (y initialized before call). Second throws ReferenceError (z in TDZ).

### Challenge 3: Fix Strict Mode Errors
```js
"use strict";
function calc(a, a) { sum = a + a; return sum; }
var public = calc(1, 2);
```
**Fix**: Remove duplicate param, declare sum, rename public.

---

## ⚠️ Common Mistakes

| Misconception | Reality |
|---------------|---------|
| "`let` is not hoisted" | It IS hoisted, but in TDZ |
| "`typeof` is always safe" | Throws for TDZ variables |
| "Code in `if(false)` doesn't matter" | `var` still hoisted |
| "TDZ is about code position" | TDZ is about execution TIME |

---

## 🔗 What's Next
**Day 3**: Lexical Scope & Closures Basics
