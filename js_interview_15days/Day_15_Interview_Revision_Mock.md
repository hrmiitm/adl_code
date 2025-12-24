# 🔥 Day 15: Interview Revision & Mock

> **Goal**: Final revision, rapid-fire Q&A, and mock interview practice.

---

## 📋 Daily Study Checklist
- [ ] Review Quick Reference cards (30 min)
- [ ] Complete Rapid-Fire 50 Questions (45 min)
- [ ] Code explanation practice (30 min)
- [ ] Mock interview simulation (45 min)

---

## 📚 Quick Reference Cards

### 🃏 Card 1: var vs let vs const
```
var: Function-scoped, hoisted with undefined, re-declarable
let: Block-scoped, TDZ, not re-declarable
const: Block-scoped, TDZ, must initialize, no reassign
```

### 🃏 Card 2: Hoisting Rules
```
var → Hoisted with undefined
let/const → Hoisted but TDZ
function declaration → Fully hoisted
function expression → Variable only
```

### 🃏 Card 3: Closure
```
A function + its lexical environment
Remembers variables even after outer function returns
Use: Data privacy, callbacks, factories
```

### 🃏 Card 4: this Binding
```
Default: global (undefined in strict)
Implicit: obj.method() → this = obj
Explicit: call/apply/bind
new: this = new object
Arrow: Lexical (inherits from parent)
```

### 🃏 Card 5: Event Loop
```
Call Stack → Web APIs → Queues → Event Loop

Priority: Microtasks > Macrotasks
Microtasks: Promise.then, queueMicrotask
Macrotasks: setTimeout, setInterval
```

### 🃏 Card 6: Promise States
```
pending → fulfilled OR rejected
.then() → handles fulfilled
.catch() → handles rejected
.finally() → always runs
```

### 🃏 Card 7: Event Handling
```
Bubbling: Target → Up to Document
Capturing: Document → Down to Target
stopPropagation: Stop bubbling/capturing
preventDefault: Stop default action
```

---

## 🎯 Rapid-Fire 50 Questions

### JavaScript Fundamentals (1-10)

1. **What is the difference between `==` and `===`?**
   `==` does type coercion, `===` checks type and value strictly.

2. **What is hoisting?**
   Moving declarations to top of scope during compilation.

3. **What is TDZ?**
   Temporal Dead Zone - time before let/const initialization.

4. **What is closure?**
   Function that remembers its lexical scope.

5. **What is the scope chain?**
   Order of scope lookups from inner to outer to global.

6. **What is execution context?**
   Environment where JS code runs (Variable Environment, Scope Chain, this).

7. **What is the call stack?**
   LIFO structure tracking function execution.

8. **What's the difference between null and undefined?**
   undefined: Variable declared but not assigned.
   null: Intentional absence of value.

9. **What is NaN?**
   "Not a Number" - result of invalid math operations.

10. **How to check for NaN?**
    `Number.isNaN(value)` - not `value === NaN` (NaN !== NaN).

### Functions & Scope (11-20)

11. **What does `bind` do?**
    Returns new function with fixed `this`.

12. **Difference between `call` and `apply`?**
    call(obj, a, b) vs apply(obj, [a, b]).

13. **What are arrow functions?**
    Concise syntax, lexical `this`, no arguments object.

14. **What is IIFE?**
    Immediately Invoked Function Expression: `(function(){})()`.

15. **What is currying?**
    Transforming f(a,b,c) into f(a)(b)(c).

16. **What is a higher-order function?**
    Function that takes or returns other functions.

17. **What is pure function?**
    Same input → same output, no side effects.

18. **What is recursion?**
    Function calling itself with a base case.

19. **What is the arguments object?**
    Array-like object containing all passed arguments.

20. **Do arrow functions have arguments?**
    No, use rest parameters instead.

### Async JavaScript (21-30)

21. **What is the event loop?**
    Mechanism that processes call stack and callbacks.

22. **What is a Promise?**
    Object representing eventual completion/failure.

23. **What are Promise states?**
    pending, fulfilled, rejected.

24. **What is Promise.all?**
    Resolves when all promises resolve, rejects on first fail.

25. **What is Promise.race?**
    Resolves/rejects with first settled promise.

26. **What is async/await?**
    Syntactic sugar over Promises for cleaner async code.

27. **What is callback hell?**
    Deeply nested callbacks making code unreadable.

28. **Microtask vs Macrotask?**
    Microtask (Promise.then) runs before Macrotask (setTimeout).

29. **What is Promise.allSettled?**
    Waits for all promises, never rejects.

30. **What is Promise.any?**
    First fulfilled wins, throws AggregateError if all reject.

### Objects & Arrays (31-40)

31. **What is destructuring?**
    Extracting values from arrays/objects into variables.

32. **What is spread operator?**
    Expands iterable: [...arr] or {...obj}.

33. **What is rest operator?**
    Collects remaining: function(...args).

34. **Deep vs shallow copy?**
    Shallow: Nested objects share reference.
    Deep: Complete independent copy.

35. **What is Object.freeze?**
    Makes object immutable (shallow).

36. **What is Object.seal?**
    Can modify, can't add/delete properties.

37. **Difference between map and forEach?**
    map returns new array, forEach returns undefined.

38. **What does reduce do?**
    Accumulates array to single value.

39. **What is optional chaining?**
    Safe property access: obj?.prop?.value.

40. **What is nullish coalescing?**
    `??` returns right side only for null/undefined.

### DOM & Events (41-45)

41. **What is event bubbling?**
    Event travels up from target to document.

42. **What is event delegation?**
    Single listener on parent handles child events.

43. **stopPropagation vs preventDefault?**
    stopPropagation: stops bubbling.
    preventDefault: stops default action.

44. **What is event.target vs event.currentTarget?**
    target: element clicked.
    currentTarget: element with listener.

45. **localStorage vs sessionStorage?**
    localStorage: persists forever.
    sessionStorage: cleared on tab close.

### Advanced Topics (46-50)

46. **What is debounce?**
    Delays execution until N ms after last call.

47. **What is throttle?**
    Limits execution to once per N ms.

48. **What is memoization?**
    Caching function results based on arguments.

49. **What is the Singleton pattern?**
    Ensures only one instance exists.

50. **What is the Observer pattern?**
    Subjects notify observers of state changes.

---

## 💻 Code Explanation Practice

### Exercise 1: Explain This Code
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
```
**Explain**: Output is 3, 3, 3 because var is function-scoped, all callbacks share same i which is 3 after loop ends.

### Exercise 2: Explain This Code
```js
const counter = (() => {
  let count = 0;
  return { inc: () => ++count, get: () => count };
})();
```
**Explain**: Module pattern. IIFE creates private `count`, returns object with methods that form closure over it.

### Exercise 3: Explain This Code
```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```
**Explain**: 1, 4, 3, 2. Sync code first, then microtasks (Promise), then macrotasks (setTimeout).

---

## 🎭 Mock Interview Simulation

### Round 1: Warm-up (5 min)
Tell me about var, let, const. Write code showing the difference.

### Round 2: Core Concepts (10 min)
- Explain closures and give a real-world example
- What is the event loop? Draw the diagram

### Round 3: Coding (15 min)
```js
// Implement debounce function
function debounce(fn, delay) {
  // Your code here
}

// Implement Promise.all
function promiseAll(promises) {
  // Your code here
}

// Implement Array.prototype.reduce
Array.prototype.myReduce = function(cb, initial) {
  // Your code here
};
```

### Round 4: Output Questions (10 min)
Predict and explain output for:
```js
// Question 1
console.log(typeof foo);
var foo = function() {};
function foo() {}

// Question 2
const obj = {
  name: 'JS',
  greet: () => console.log(this.name)
};
obj.greet();

// Question 3
async function test() {
  console.log('1');
  await Promise.resolve();
  console.log('2');
}
console.log('3');
test();
console.log('4');
```

---

## ✅ Final Interview Checklist

### Before Interview
- [ ] Review all 50 rapid-fire questions
- [ ] Practice explaining code out loud
- [ ] Review polyfills: map, filter, reduce, bind, Promise.all
- [ ] Understand event loop execution order

### During Interview
- [ ] Ask clarifying questions
- [ ] Think out loud
- [ ] Start with brute force, then optimize
- [ ] Discuss trade-offs

### Key Topics to Master
1. ⭐ Closures (90% of interviews)
2. ⭐ Event Loop (80% of interviews)
3. ⭐ Promises/async-await (80% of interviews)
4. ⭐ `this` keyword (70% of interviews)
5. ⭐ Hoisting/TDZ (60% of interviews)

---

## 📚 15-Day Summary

| Day | Topic | Key Concepts |
|-----|-------|--------------|
| 1 | Core JS | var/let/const, Execution Context, Call Stack |
| 2 | Hoisting | Hoisting, TDZ, Strict Mode |
| 3 | Closures I | Lexical Scope, Closure Basics |
| 4 | Closures II | Advanced Patterns, Memory |
| 5 | this | Binding Rules, Arrow Functions |
| 6 | call/apply/bind | Methods + Polyfills |
| 7 | Callbacks/Promises | Async Patterns |
| 8 | async/await | Modern Async, Promise APIs |
| 9 | Event Loop | Microtasks, Macrotasks |
| 10 | DOM | Events, Delegation |
| 11 | ES6+ | Modern Syntax |
| 12 | Arrays/Objects | Methods + Polyfills |
| 13 | Performance | Memory, Debounce, Throttle |
| 14 | Patterns | Design Patterns |
| 15 | Revision | Mock Interview |

---

## 🎯 Final Advice

> **"Show your thinking process, not just the answer."**

1. **Explain WHY** - Interviewers want to see understanding
2. **Draw diagrams** - For event loop, call stack, scope chain
3. **Start simple** - Then optimize your solution
4. **Admit gaps** - "I don't know, but here's how I'd approach it"
5. **Practice speaking** - Explain code out loud daily

---

**Good luck with your interviews! 🚀**

You've covered everything needed for JavaScript interviews. Now practice, practice, practice!
