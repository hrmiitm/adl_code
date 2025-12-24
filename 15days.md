

# 🔥 15-Day JavaScript Mastery Plan (Web + Interview)

> Goal: **Strong JS fundamentals + async mastery + browser internals + clean patterns**

---

## 🗓️ DAYS 1–2: Core JS (Interview Killers)

### Topics

* `var` vs `let` vs `const` (scope, hoisting)
* Execution Context
* Call Stack
* **Hoisting (deep)**
* Temporal Dead Zone (TDZ)
* Strict mode

### Must-Answer Interview Questions

* Why `let` is not hoisted like `var`?
* What is execution context?
* How JS code runs line by line?

### Practice

```js
console.log(a);
let a = 10;
```

Explain **WHY error occurs**, not just that it occurs.

---

## 🗓️ DAYS 3–4: Closures & Scope (Very Important)

### Topics

* Lexical Scope
* **Closures (real use cases)**
* Data hiding
* Function factories

### Interview Focus

* Why closures don’t get garbage collected?
* Closures in loops (`var` vs `let`)
* Memory leak examples

### Practice

```js
function counter() {
  let count = 0;
  return () => ++count;
}
```

Explain **step-by-step memory behavior**.

---

## 🗓️ DAYS 5–6: `this`, Call, Apply, Bind

### Topics

* `this` in:

  * global
  * function
  * arrow function
  * object method
* `call`, `apply`, `bind`
* Polyfill of `bind`

### Interview Focus

* Why arrow functions don’t have `this`?
* Difference between `bind` and `call`

### Practice

```js
const obj = {
  name: "JS",
  greet() {
    console.log(this.name);
  }
};
```

Break & fix `this`.

---

## 🗓️ DAYS 7–8: Async JavaScript (MOST IMPORTANT)

### Topics

* Callback
* Callback Hell
* **Promise lifecycle**
* `async / await`
* Error handling
* Promise chaining

### Interview Focus

* Why promises were introduced?
* `Promise.all`, `allSettled`, `race`, `any`
* Error propagation in async/await

### Practice

```js
async function fetchData() {
  try {
    await fetch(url);
  } catch (e) {
    console.error(e);
  }
}
```

---

## 🗓️ DAY 9: Event Loop (Top Interview Topic)

### Topics

* Call Stack
* Web APIs
* Microtask Queue
* Macrotask Queue
* Event Loop flow

### Interview Questions

* Order of execution
* Why `Promise.then` runs before `setTimeout`

### Practice

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

👉 You must **explain WHY**, not just output.

---

## 🗓️ DAY 10: DOM & Browser APIs

### Topics

* DOM traversal
* Event bubbling & capturing
* Event delegation
* `preventDefault` vs `stopPropagation`

### Interview Focus

* Why event delegation is faster?
* Real use case (lists, tables)

### Practice

Build a **Todo list** using event delegation.

---

## 🗓️ DAY 11: ES6+ (Write Modern JS)

### Topics

* Destructuring
* Spread / Rest
* Optional chaining
* Nullish coalescing
* Modules (`import/export`)

### Interview Focus

* `...` vs `Object.assign`
* Default parameters vs `||`

---

## 🗓️ DAY 12: Arrays & Objects (Tricky Questions)

### Topics

* `map`, `filter`, `reduce`
* Deep vs Shallow copy
* `Object.freeze`, `seal`
* `==` vs `===`

### Practice

* Implement `map`, `filter`
* Flatten array using `reduce`

---

## 🗓️ DAY 13: Memory & Performance

### Topics

* Garbage Collection (basic)
* Memory leaks
* Debounce & Throttle
* Lazy loading

### Interview Focus

* When to use debounce vs throttle
* Closures causing memory leaks

---

## 🗓️ DAY 14: Design Patterns (JS Level)

### Topics

* Module Pattern
* Singleton
* Factory
* Observer (event system)

### Practice

* Create simple Pub-Sub system

---

## 🗓️ DAY 15: Interview Revision & Mock

### Do This

* Revise:

  * Closures
  * Event Loop
  * Promises
  * `this`
* Solve:

  * JS interview questions
* Explain code **out loud**

---

# ❌ What NOT to Overdo

* Heavy DSA in JS

---

# 🎯 Final Advice (Very Important)

Since you:

* Are **final year**
* Strong in **Linux, backend concepts**
* Learning **AI / DL**

👉 Master **JS internals**, not just syntax.
Interviewers test **how you think**, not how much you remember.

---

You must include On daily basis:

* 📌 **Daily study checklist**
* 📌 **JS interview Q&A at least 20 questions every day, 10 easy and conceptual and 10 questions difficulty level medium to hard and previously interview questions**

