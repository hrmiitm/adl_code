# 🔥 Day 13: Memory Management & Performance

> **Goal**: Understand garbage collection, memory leaks, and master debounce/throttle.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Garbage Collection Basics

**How JS Manages Memory:**
```
┌────────────────────────────────────────┐
│            MEMORY LIFECYCLE             │
│                                         │
│  1. Allocate memory (declaring vars)    │
│  2. Use memory (read/write)             │
│  3. Release when no longer needed       │
│     (automatic via garbage collector)   │
└────────────────────────────────────────┘
```

**Mark-and-Sweep Algorithm:**
1. GC starts from "roots" (global objects, local variables)
2. Marks all reachable objects
3. Sweeps (frees) unreachable objects

```js
let user = { name: 'Alice' };  // Memory allocated
user = null;                    // Object becomes unreachable
// GC will eventually free the { name: 'Alice' } object
```

---

### 2. Common Memory Leaks

#### 1. Accidental Globals
```js
function leak() {
  leaked = 'I am global!'; // Missing var/let/const
}
// Fix: Use strict mode or always declare
```

#### 2. Forgotten Event Listeners
```js
// ❌ Leak
element.addEventListener('click', handler);
// element removed but handler still references it

// ✅ Fix
element.removeEventListener('click', handler);
```

#### 3. Closures Holding References
```js
function process() {
  const largeData = new Array(1000000);
  
  return function() {
    // Uses largeData indirectly
    console.log(largeData.length);
  };
}
const fn = process(); // largeData never freed
```

#### 4. Detached DOM Nodes
```js
const elements = [];
function addElement() {
  const div = document.createElement('div');
  document.body.appendChild(div);
  elements.push(div); // Keep reference in array
  document.body.removeChild(div); // Still in memory!
}
// Fix: Clear array when done
```

---

### 3. Debounce

**Definition**: Delays execution until N ms after LAST call. Useful for search input, resize.

```js
function debounce(fn, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Usage
const search = debounce((query) => {
  console.log('Searching:', query);
}, 300);

input.addEventListener('input', (e) => search(e.target.value));
// Only executes 300ms after user stops typing
```

**With Leading Edge (Immediate):**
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

---

### 4. Throttle

**Definition**: Limits execution to once per N ms. Useful for scroll, resize, mouse move.

```js
function throttle(fn, limit) {
  let inThrottle = false;
  
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Usage
const handleScroll = throttle(() => {
  console.log('Scroll position:', window.scrollY);
}, 100);

window.addEventListener('scroll', handleScroll);
// Executes at most once per 100ms
```

**With Trailing Edge:**
```js
function throttle(fn, limit) {
  let lastCall = 0;
  let lastArgs = null;
  let timeoutId = null;
  
  return function(...args) {
    const now = Date.now();
    const remaining = limit - (now - lastCall);
    
    if (remaining <= 0) {
      fn.apply(this, args);
      lastCall = now;
    } else {
      lastArgs = args;
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          fn.apply(this, lastArgs);
          lastCall = Date.now();
          timeoutId = null;
        }, remaining);
      }
    }
  };
}
```

---

### 5. Memoization

```js
function memoize(fn) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Usage
const expensiveCalc = memoize((n) => {
  console.log('Computing...');
  return n * n;
});

expensiveCalc(5); // Computing... 25
expensiveCalc(5); // 25 (cached)
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: How does JavaScript garbage collection work?**
Uses mark-and-sweep algorithm. Marks reachable objects from roots, frees unmarked memory.

**Q2: What is a memory leak?**
When memory is allocated but never released, causing application to use more memory over time.

**Q3: What is debounce?**
Delays function execution until N ms after the last call. Groups rapid calls into one.

**Q4: What is throttle?**
Limits function execution to at most once per N ms.

**Q5: When to use debounce vs throttle?**
Debounce: Search input, form validation (want final value)
Throttle: Scroll, resize (want regular updates)

**Q6: What causes memory leaks in closures?**
When closures hold references to large objects that are no longer needed.

**Q7: How to prevent memory leaks with event listeners?**
Remove listeners with `removeEventListener` when element is destroyed.

**Q8: What is memoization?**
Caching function results based on arguments to avoid recalculation.

**Q9: What are "roots" in garbage collection?**
Starting points for reachability: global objects, current call stack, closures.

**Q10: How does strict mode prevent memory leaks?**
Throws error for accidental globals: `x = 1` without declaration.

---

### Medium/Hard (10 Questions)

**Q11: Implement debounce with cancel:**
```js
function debounce(fn, delay) {
  let timeoutId;
  
  const debounced = function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
  
  debounced.cancel = () => clearTimeout(timeoutId);
  
  return debounced;
}
```

**Q12: Implement throttle with requestAnimationFrame:**
```js
function throttleRAF(fn) {
  let scheduled = false;
  
  return function(...args) {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(() => {
        fn.apply(this, args);
        scheduled = false;
      });
    }
  };
}
```

**Q13: Find memory leak in this code:**
```js
let data = [];
setInterval(() => {
  data.push(new Array(10000));
}, 100);
```
**Answer**: `data` array grows forever. Fix: Limit array size or clear periodically.

**Q14: Implement memoize with LRU cache:**
```js
function memoizeLRU(fn, maxSize = 10) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value); // Move to end
      return value;
    }
    
    const result = fn.apply(this, args);
    cache.set(key, result);
    
    if (cache.size > maxSize) {
      cache.delete(cache.keys().next().value); // Remove oldest
    }
    
    return result;
  };
}
```

**Q15: Output?**
```js
const throttled = throttle(console.log, 1000);
throttled('a'); throttled('b'); throttled('c');
```
**Answer**: `'a'` immediately. `'b'` and `'c'` ignored (within throttle window).

**Q16: Fix memory leak:**
```js
class Component {
  constructor() {
    this.listener = () => this.update();
    window.addEventListener('resize', this.listener);
  }
  update() { /* ... */ }
}
```
**Fix**:
```js
destroy() {
  window.removeEventListener('resize', this.listener);
}
```

**Q17: Implement leading + trailing debounce:**
```js
function debounce(fn, delay, options = {}) {
  let timeoutId;
  let lastArgs;
  const { leading = false, trailing = true } = options;
  
  return function(...args) {
    lastArgs = args;
    const callNow = leading && !timeoutId;
    
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (trailing && lastArgs) fn.apply(this, lastArgs);
    }, delay);
    
    if (callNow) fn.apply(this, args);
  };
}
```

**Q18: Why is this a memory leak?**
```js
const cache = {};
function process(id) {
  cache[id] = fetchData(id);
  return cache[id];
}
```
**Answer**: Cache grows unboundedly. Use Map with LRU eviction or WeakMap.

**Q19: Implement lazy loading:**
```js
function lazyLoad(factory) {
  let instance;
  return function() {
    if (!instance) {
      instance = factory();
    }
    return instance;
  };
}
```

**Q20: Difference between WeakMap and Map for caching?**
WeakMap: Keys are weakly held, GC can collect when no other references.
Map: Keys strongly held, prevents GC even if unused.

---

## 💻 Practical Challenges

### Challenge 1: Debounced Search
```js
const search = debounce(async (query) => {
  const results = await fetch(`/api/search?q=${query}`);
  displayResults(await results.json());
}, 300);

input.addEventListener('input', e => search(e.target.value));
```

### Challenge 2: Throttled Scroll Handler
```js
const updateUI = throttle(() => {
  const scrollPercent = (window.scrollY / document.body.scrollHeight) * 100;
  progressBar.style.width = `${scrollPercent}%`;
}, 16); // ~60fps

window.addEventListener('scroll', updateUI);
```

### Challenge 3: Memory-Efficient Cache
```js
class Cache {
  constructor(maxSize) {
    this.cache = new Map();
    this.maxSize = maxSize;
  }
  
  get(key) {
    if (!this.cache.has(key)) return undefined;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }
  
  set(key, value) {
    if (this.cache.size >= this.maxSize) {
      this.cache.delete(this.cache.keys().next().value);
    }
    this.cache.set(key, value);
  }
}
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Forgetting to remove listeners | Major leak source |
| Unbounded cache growth | Use LRU or WeakMap |
| Confusing debounce/throttle | Know the difference |
| Not handling `this` in implementations | Use `.apply(this, args)` |

---

## 🔗 What's Next
**Day 14**: Design Patterns in JavaScript
