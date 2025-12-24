# 🔥 Day 8: async/await & Promise APIs

> **Goal**: Master modern async syntax and powerful Promise methods.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. async/await Fundamentals

```js
// Promise-based
function fetchData() {
  return fetch('/api/data')
    .then(res => res.json())
    .then(data => console.log(data));
}

// async/await (same thing, cleaner)
async function fetchData() {
  const res = await fetch('/api/data');
  const data = await res.json();
  console.log(data);
}
```

**Key Points:**
- `async` functions always return a Promise
- `await` pauses execution until Promise resolves
- Can only use `await` inside `async` functions (or top-level in modules)

---

### 2. Error Handling

```js
// try/catch
async function fetchData() {
  try {
    const res = await fetch('/api/data');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Failed:', error);
    throw error; // Re-throw if needed
  }
}

// .catch() on async call
fetchData().catch(console.error);
```

---

### 3. Sequential vs Parallel Execution

```js
// ❌ Sequential (slow) - each waits for previous
async function sequential() {
  const a = await fetch('/api/a'); // 1 second
  const b = await fetch('/api/b'); // +1 second = 2 total
}

// ✅ Parallel (fast)
async function parallel() {
  const [a, b] = await Promise.all([
    fetch('/api/a'),
    fetch('/api/b')
  ]); // 1 second total
}
```

---

### 4. Promise APIs

#### Promise.all()
```js
// All must succeed, fails on first rejection
const results = await Promise.all([
  fetch('/api/1'),
  fetch('/api/2'),
  fetch('/api/3')
]);
// results = [response1, response2, response3]
```

#### Promise.allSettled()
```js
// Wait for all, never rejects
const results = await Promise.allSettled([
  Promise.resolve(1),
  Promise.reject('Error'),
  Promise.resolve(3)
]);
// [
//   { status: 'fulfilled', value: 1 },
//   { status: 'rejected', reason: 'Error' },
//   { status: 'fulfilled', value: 3 }
// ]
```

#### Promise.race()
```js
// First to settle wins
const first = await Promise.race([
  delay(100).then(() => 'slow'),
  delay(50).then(() => 'fast')
]);
// first = 'fast'
```

#### Promise.any()
```js
// First fulfilled wins (ignores rejections)
const first = await Promise.any([
  Promise.reject('err1'),
  delay(100).then(() => 'slow'),
  delay(50).then(() => 'fast')
]);
// first = 'fast'
// Throws AggregateError if ALL reject
```

---

### 5. Common Patterns

```js
// Retry pattern
async function retry(fn, attempts = 3) {
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === attempts - 1) throw e;
    }
  }
}

// Timeout pattern
async function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) => 
    setTimeout(() => reject(new Error('Timeout')), ms)
  );
  return Promise.race([promise, timeout]);
}

// Batch processing
async function processBatch(items, fn, batchSize = 5) {
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    await Promise.all(batch.map(fn));
  }
}
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What does async function return?**
Always a Promise, even if you return a plain value.

**Q2: What does await do?**
Pauses async function execution until the Promise resolves.

**Q3: How to handle errors in async/await?**
Using try/catch blocks or `.catch()` on the returned Promise.

**Q4: Difference between Promise.all and Promise.allSettled?**
`all`: Rejects on first failure. `allSettled`: Waits for all, never rejects.

**Q5: What is Promise.race?**
Returns first Promise to settle (resolve OR reject).

**Q6: What is Promise.any?**
Returns first Promise to fulfill (ignores rejections).

**Q7: Can you use await outside async function?**
Only in ES modules (top-level await). Not in regular scripts.

**Q8: Does await block the main thread?**
No. It only pauses the async function; other code continues.

**Q9: What happens if you don't await a Promise?**
Function continues immediately; Promise runs in background.

**Q10: How to run Promises in parallel?**
Use `Promise.all([p1, p2, p3])` or start all, then await.

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
async function test() {
  return 1;
}
test().then(console.log);
console.log(2);
```
**Answer**: `2, 1`. Sync code runs first; `.then` is microtask.

**Q12: Output?**
```js
async function a() { return 'a'; }
async function b() { throw 'b'; }
Promise.all([a(), b()]).then(console.log).catch(console.log);
```
**Answer**: `"b"`. Promise.all fails fast on first rejection.

**Q13: Output?**
```js
const p1 = Promise.resolve(1);
const p2 = new Promise(r => setTimeout(() => r(2), 100));
const p3 = 3;
Promise.all([p1, p2, p3]).then(console.log);
```
**Answer**: `[1, 2, 3]`. Non-promises are wrapped in Promise.resolve.

**Q14: Rewrite with async/await:**
```js
fetch('/api/user')
  .then(r => r.json())
  .then(user => fetch(`/api/posts/${user.id}`))
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);
```
**Answer:**
```js
async function getData() {
  try {
    const userRes = await fetch('/api/user');
    const user = await userRes.json();
    const postsRes = await fetch(`/api/posts/${user.id}`);
    const posts = await postsRes.json();
    console.log(posts);
  } catch (e) {
    console.error(e);
  }
}
```

**Q15: Output?**
```js
async function test() {
  console.log(1);
  await Promise.resolve();
  console.log(2);
}
console.log(3);
test();
console.log(4);
```
**Answer**: `3, 1, 4, 2`. After await, code goes to microtask queue.

**Q16: Implement Promise.all:**
```js
function myAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let count = 0;
    promises.forEach((p, i) => {
      Promise.resolve(p).then(val => {
        results[i] = val;
        if (++count === promises.length) resolve(results);
      }).catch(reject);
    });
  });
}
```

**Q17: Output?**
```js
Promise.race([
  new Promise(r => setTimeout(() => r(1), 100)),
  new Promise((_, j) => setTimeout(() => j(2), 50))
]).then(console.log).catch(console.log);
```
**Answer**: `2`. Rejection finishes first.

**Q18: Output?**
```js
Promise.any([
  Promise.reject(1),
  Promise.reject(2),
  Promise.reject(3)
]).catch(e => console.log(e.errors));
```
**Answer**: `[1, 2, 3]`. AggregateError when all reject.

**Q19: Implement Promise.race:**
```js
function myRace(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach(p => Promise.resolve(p).then(resolve, reject));
  });
}
```

**Q20: Output?**
```js
async function test() {
  const result = await Promise.allSettled([
    Promise.resolve(1),
    Promise.reject('err')
  ]);
  console.log(result.length);
}
test();
```
**Answer**: `2`. allSettled never rejects; returns all results.

---

## 💻 Practical Challenges

### Challenge 1: Implement withRetry
```js
async function withRetry(fn, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === retries - 1) throw e;
      await new Promise(r => setTimeout(r, delay));
    }
  }
}
```

### Challenge 2: Implement Promise.allSettled
```js
function myAllSettled(promises) {
  return Promise.all(promises.map(p => 
    Promise.resolve(p)
      .then(value => ({ status: 'fulfilled', value }))
      .catch(reason => ({ status: 'rejected', reason }))
  ));
}
```

### Challenge 3: Concurrent Limit
```js
async function asyncPool(limit, items, fn) {
  const results = [];
  const executing = [];
  
  for (const item of items) {
    const p = Promise.resolve().then(() => fn(item));
    results.push(p);
    
    if (items.length >= limit) {
      const e = p.then(() => executing.splice(executing.indexOf(e), 1));
      executing.push(e);
      if (executing.length >= limit) await Promise.race(executing);
    }
  }
  return Promise.all(results);
}
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Sequential awaits when parallel is possible | Use Promise.all |
| Forgetting try/catch | Unhandled rejections |
| await in forEach | Use for...of or Promise.all |
| Not handling Promise.any AggregateError | Throws when all reject |

---

## 🔗 What's Next
**Day 9**: Event Loop - Microtask, Macrotask, Web APIs
