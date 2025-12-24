# 🔥 Day 9: Event Loop (Top Interview Topic)

> **Goal**: Master the Event Loop, microtasks, and macrotasks - the #1 JS interview question.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. JavaScript Runtime Model

```
┌─────────────────────────────────────────────────────────┐
│                     JAVASCRIPT ENGINE                    │
│  ┌─────────────────┐    ┌────────────────────────────┐  │
│  │   CALL STACK    │    │         HEAP               │  │
│  │   (execution)   │    │   (memory allocation)      │  │
│  └─────────────────┘    └────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                     WEB APIs                             │
│   setTimeout, fetch, DOM events, etc.                   │
└─────────────────────────────────────────────────────────┘
                          │
          ┌───────────────┴───────────────┐
          ▼                               ▼
┌──────────────────┐           ┌──────────────────┐
│  MICROTASK QUEUE │           │   TASK QUEUE     │
│  (high priority) │           │   (macrotasks)   │
│  - Promise.then  │           │  - setTimeout    │
│  - queueMicrotask│           │  - setInterval   │
│  - MutationObs   │           │  - I/O callbacks │
└──────────────────┘           └──────────────────┘
          │                               │
          └───────────┬───────────────────┘
                      ▼
              ┌───────────────┐
              │  EVENT LOOP   │
              │ (orchestrator)│
              └───────────────┘
```

---

### 2. Event Loop Algorithm

```
1. Execute synchronous code in call stack
2. When stack is empty:
   a. Process ALL microtasks
   b. Render (if time for repaint)
   c. Process ONE macrotask
3. Repeat
```

**Key Rule**: Microtasks run BEFORE next macrotask!

---

### 3. Microtasks vs Macrotasks

| Microtasks (High Priority) | Macrotasks (Normal Priority) |
|---------------------------|------------------------------|
| Promise.then/catch/finally | setTimeout |
| queueMicrotask() | setInterval |
| MutationObserver | setImmediate (Node) |
| process.nextTick (Node) | I/O operations |
| async/await continuation | UI rendering |

---

### 4. Classic Example

```js
console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('4');
```

**Output**: `1, 4, 3, 2`

**Why?**
1. `console.log('1')` - sync, runs immediately
2. `setTimeout` - macrotask, queued
3. `Promise.then` - microtask, queued
4. `console.log('4')` - sync, runs immediately
5. Stack empty → process microtasks → `3`
6. Process macrotask → `2`

---

### 5. Complex Example

```js
console.log('start');

setTimeout(() => {
  console.log('timeout 1');
  Promise.resolve().then(() => console.log('promise inside timeout'));
}, 0);

Promise.resolve().then(() => {
  console.log('promise 1');
  setTimeout(() => console.log('timeout inside promise'), 0);
});

Promise.resolve().then(() => console.log('promise 2'));

console.log('end');
```

**Output**: 
```
start
end
promise 1
promise 2
timeout 1
promise inside timeout
timeout inside promise
```

---

### 6. async/await and Event Loop

```js
async function foo() {
  console.log('foo start');
  await bar();
  console.log('foo end'); // Goes to microtask queue!
}

async function bar() {
  console.log('bar');
}

console.log('script start');
foo();
console.log('script end');
```

**Output**: `script start, foo start, bar, script end, foo end`

**Why?** `await` pauses, puts continuation in microtask queue.

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is the Event Loop?**
A mechanism that allows JS to perform non-blocking operations by offloading tasks to Web APIs and processing callbacks via task queues.

**Q2: What is the difference between microtask and macrotask?**
Microtasks (Promise.then) have higher priority and run before macrotasks (setTimeout). All microtasks run before next macrotask.

**Q3: Why does Promise.then run before setTimeout?**
Promise callbacks go to microtask queue, setTimeout to macrotask queue. Microtasks are processed first.

**Q4: What is the Call Stack?**
LIFO data structure tracking function execution. When a function is called, it's pushed; when it returns, it's popped.

**Q5: What are Web APIs?**
Browser-provided APIs (setTimeout, fetch, DOM events) that handle async operations outside JS engine.

**Q6: Is JavaScript single-threaded?**
JS execution is single-threaded, but Web APIs can use additional threads (like for network requests).

**Q7: When does the microtask queue flush?**
After the call stack is empty, before the next macrotask.

**Q8: What is queueMicrotask?**
API to explicitly add a microtask: `queueMicrotask(() => console.log('microtask'))`.

**Q9: How does async/await relate to the event loop?**
After await, the rest of the function becomes a microtask.

**Q10: What happens if a microtask schedules another microtask?**
It runs in the same microtask cycle before any macrotask.

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
Promise.resolve().then(() => setTimeout(() => console.log(4), 0));
Promise.resolve().then(() => console.log(5));
setTimeout(() => console.log(6), 0);
console.log(7);
```
**Answer**: `1, 7, 3, 5, 2, 6, 4`

**Q12: Output?**
```js
async function async1() {
  console.log('async1 start');
  await async2();
  console.log('async1 end');
}
async function async2() { console.log('async2'); }

console.log('start');
async1();
new Promise(resolve => {
  console.log('promise1');
  resolve();
}).then(() => console.log('promise2'));
console.log('end');
```
**Answer**: `start, async1 start, async2, promise1, end, async1 end, promise2`

**Q13: Output?**
```js
setTimeout(() => console.log(1), 0);
Promise.resolve()
  .then(() => console.log(2))
  .then(() => console.log(3));
Promise.resolve().then(() => console.log(4));
console.log(5);
```
**Answer**: `5, 2, 4, 3, 1`

**Q14: Can microtasks starve macrotasks?**
Yes! If microtasks keep adding more microtasks, setTimeout callback never runs.
```js
function loop() { Promise.resolve().then(loop); }
loop(); // setTimeout will never run!
```

**Q15: Output?**
```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => {
  console.log('C');
  setTimeout(() => console.log('D'), 0);
});
setTimeout(() => console.log('E'), 0);
console.log('F');
```
**Answer**: `A, F, C, B, E, D`

**Q16: Output?**
```js
const p = Promise.resolve();
p.then(() => console.log(1)).then(() => console.log(2));
p.then(() => console.log(3));
console.log(4);
```
**Answer**: `4, 1, 3, 2`. Same promise, callbacks queued in order, but chained `.then` waits.

**Q17: Output?**
```js
async function f() {
  return await 10;
}
f().then(console.log);
console.log(20);
```
**Answer**: `20, 10`. await pauses, then result goes to microtask.

**Q18: Output?**
```js
queueMicrotask(() => console.log(1));
Promise.resolve().then(() => console.log(2));
setTimeout(() => console.log(3), 0);
console.log(4);
```
**Answer**: `4, 1, 2, 3`. Both are microtasks, order preserved.

**Q19: Why can setTimeout(fn, 0) still have delay?**
Minimum delay is ~4ms in browsers. Also must wait for microtasks and rendering.

**Q20: Output?**
```js
console.log(1);
setTimeout(() => console.log(2), 10);
setTimeout(() => console.log(3), 0);
new Promise(r => { console.log(4); r(); })
  .then(() => console.log(5));
console.log(6);
```
**Answer**: `1, 4, 6, 5, 3, 2`

---

## 💻 Practical Challenges

### Challenge 1: Predict Output
```js
console.log('1');
setTimeout(function() {
  console.log('2');
  Promise.resolve().then(function() { console.log('3'); });
});
new Promise(function(resolve) {
  console.log('4');
  resolve();
}).then(function() {
  console.log('5');
});
console.log('6');
```
**Answer**: `1, 4, 6, 5, 2, 3`

### Challenge 2: Create a Scheduler
```js
class Scheduler {
  constructor() { this.queue = []; this.running = 0; this.limit = 2; }
  
  add(promiseCreator) {
    return new Promise(resolve => {
      this.queue.push(() => promiseCreator().then(resolve));
      this.run();
    });
  }
  
  run() {
    while (this.running < this.limit && this.queue.length) {
      const task = this.queue.shift();
      this.running++;
      task().then(() => { this.running--; this.run(); });
    }
  }
}
```

### Challenge 3: Visualize Event Loop
Draw the state of call stack and queues for:
```js
console.log('sync');
Promise.resolve().then(() => console.log('micro'));
setTimeout(() => console.log('macro'), 0);
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| "setTimeout(0) runs immediately" | Runs after microtasks |
| "Promises are slow" | Microtasks run before setTimeout |
| "async/await is different from promises" | Same mechanism, different syntax |
| Ignoring microtask priority | Critical for understanding execution order |

---

## 🔗 What's Next
**Day 10**: DOM & Browser APIs - Events, Delegation
