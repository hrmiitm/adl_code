# 🔥 Day 7: Callbacks, Callback Hell & Promises

> **Goal**: Understand async patterns from callbacks to promises - essential for any JS interview.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Callbacks

**Definition**: A function passed to another function to be executed later.

```js
function fetchData(callback) {
  setTimeout(() => {
    callback('Data received');
  }, 1000);
}

fetchData((data) => console.log(data)); // "Data received" (after 1s)
```

**Synchronous vs Asynchronous Callbacks:**
```js
// Synchronous - runs immediately
[1, 2, 3].map(x => x * 2);

// Asynchronous - runs later
setTimeout(() => console.log('Later'), 1000);
```

---

### 2. Callback Hell (Pyramid of Doom)

```js
// ❌ Callback Hell
getData(function(a) {
  getMoreData(a, function(b) {
    getEvenMoreData(b, function(c) {
      getFinalData(c, function(d) {
        console.log(d);
        // Error handling nightmare!
      });
    });
  });
});
```

**Problems:**
- Hard to read and maintain
- Difficult error handling
- Inversion of control (trusting callback will run correctly)

---

### 3. Promises - The Solution

**Definition**: An object representing eventual completion/failure of an async operation.

```js
const promise = new Promise((resolve, reject) => {
  // Async work here
  setTimeout(() => {
    const success = true;
    if (success) resolve('Done!');
    else reject(new Error('Failed'));
  }, 1000);
});

promise
  .then(result => console.log(result))
  .catch(error => console.error(error));
```

#### Promise States
```
┌─────────────────────────────────────┐
│           PENDING                    │
│   (initial state, waiting)           │
└──────────────┬──────────────────────┘
               │
       ┌───────┴───────┐
       ▼               ▼
┌─────────────┐  ┌─────────────┐
│  FULFILLED  │  │  REJECTED   │
│  (success)  │  │  (failure)  │
└─────────────┘  └─────────────┘
```

---

### 4. Promise Chaining

```js
fetchUser(1)
  .then(user => fetchPosts(user.id))
  .then(posts => fetchComments(posts[0].id))
  .then(comments => console.log(comments))
  .catch(error => console.error(error)); // Catches any error in chain!
```

**Key Points:**
- Each `.then()` returns a NEW promise
- Return value becomes next `.then()`'s input
- Returning a promise waits for it
- One `.catch()` handles all errors

```js
Promise.resolve(1)
  .then(x => x + 1)      // 2
  .then(x => x * 2)      // 4
  .then(x => { throw new Error('Oops'); })
  .then(x => x + 1)      // Skipped!
  .catch(e => 'Recovered')
  .then(x => console.log(x)); // "Recovered"
```

---

### 5. Creating Promises

```js
// Promisify a callback function
function readFilePromise(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}

// Immediately resolved/rejected
const resolved = Promise.resolve(42);
const rejected = Promise.reject(new Error('Fail'));
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is a callback?**
A function passed to another function to be executed after an operation completes.

**Q2: What is callback hell?**
Deeply nested callbacks creating pyramid-shaped code that's hard to read and maintain.

**Q3: What are the three states of a Promise?**
Pending (initial), Fulfilled (success), Rejected (failure).

**Q4: Why were promises introduced?**
To solve callback hell, provide better error handling, and avoid inversion of control.

**Q5: What does `.then()` return?**
A new Promise, enabling chaining.

**Q6: What's the difference between `.then(a, b)` and `.then(a).catch(b)`?**
`.then(a, b)`: `b` catches only promise's rejection.
`.then(a).catch(b)`: `b` catches errors from both promise AND `a`.

**Q7: How to create an already-resolved promise?**
`Promise.resolve(value)` or `Promise.reject(error)`.

**Q8: What happens if you throw inside `.then()`?**
The returned promise becomes rejected with the thrown value.

**Q9: What is promise chaining?**
Calling `.then()` on the promise returned by previous `.then()`.

**Q10: How does `.catch()` work?**
Handles any rejected promise in the chain above it.

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
Promise.resolve(1)
  .then(x => x + 1)
  .then(x => { throw x; })
  .then(x => x + 1)
  .catch(x => x + 1)
  .then(x => console.log(x));
```
**Answer**: `3`. Chain: 1→2→throw→caught by catch (2+1=3)→logged.

**Q12: Output?**
```js
Promise.resolve()
  .then(() => console.log(1))
  .then(() => console.log(2));
Promise.resolve()
  .then(() => console.log(3))
  .then(() => console.log(4));
```
**Answer**: `1, 3, 2, 4`. Microtask queue processes one per chain.

**Q13: Convert callback to promise:**
```js
function fetchData(url, callback) {
  setTimeout(() => callback(null, 'data'), 100);
}

// Promisified
function fetchDataPromise(url) {
  return new Promise((resolve, reject) => {
    fetchData(url, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}
```

**Q14: Output?**
```js
new Promise((resolve, reject) => {
  resolve('OK');
  reject('Error'); // Ignored
}).then(console.log);
```
**Answer**: `"OK"`. Once resolved, further resolve/reject calls are ignored.

**Q15: Output?**
```js
Promise.resolve('A')
  .then(res => { throw new Error('B'); })
  .catch(err => 'C')
  .then(res => console.log(res));
```
**Answer**: `"C"`. Error caught, catch returns `'C'`, chain continues.

**Q16: What's wrong with this?**
```js
promise.then(data => {
  promise.then(more => console.log(more));
});
```
**Answer**: Nested promises - defeats purpose of chaining. Use: `.then(data => fetch(data)).then(more => ...)`.

**Q17: Output?**
```js
Promise.reject('Error')
  .catch(e => e)
  .then(console.log);
```
**Answer**: `"Error"`. Catch returns value, continues chain.

**Q18: Create delay function:**
```js
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
await delay(1000); // Wait 1 second
```

**Q19: Output?**
```js
Promise.resolve()
  .then(() => Promise.reject('Error'))
  .then(() => console.log('Never'))
  .catch(console.log);
```
**Answer**: `"Error"`. Returned rejection propagates; next `.then` skipped.

**Q20: Implement retry logic:**
```js
function retry(fn, times) {
  return fn().catch(err => {
    if (times > 0) return retry(fn, times - 1);
    throw err;
  });
}
```

---

## 💻 Practical Challenges

### Challenge 1: Promisify setTimeout
```js
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

wait(1000).then(() => console.log('1 second passed'));
```

### Challenge 2: Sequential Execution
```js
// Execute promises sequentially
function sequential(promiseFns) {
  return promiseFns.reduce(
    (chain, fn) => chain.then(results => 
      fn().then(result => [...results, result])
    ),
    Promise.resolve([])
  );
}
```

### Challenge 3: Promise Timeout
```js
function timeout(promise, ms) {
  const timeoutP = new Promise((_, reject) => 
    setTimeout(() => reject(new Error('Timeout')), ms)
  );
  return Promise.race([promise, timeoutP]);
}
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Forgetting to return in `.then()` | Next `.then` receives `undefined` |
| Nesting promises | Use chaining instead |
| No `.catch()` at end | Unhandled rejections |
| Mixing callbacks and promises | Pick one pattern |

---

## 🔗 What's Next
**Day 8**: async/await, Promise APIs, Error Handling
