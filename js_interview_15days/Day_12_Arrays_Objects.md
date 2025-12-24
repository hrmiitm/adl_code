# 🔥 Day 12: Arrays & Objects - Deep Dive + Polyfills

> **Goal**: Master array methods, object manipulation, and interview-favorite polyfills.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Essential Array Methods

```js
// map - Transform each element
[1, 2, 3].map(x => x * 2); // [2, 4, 6]

// filter - Keep elements that pass test
[1, 2, 3, 4].filter(x => x > 2); // [3, 4]

// reduce - Accumulate to single value
[1, 2, 3, 4].reduce((acc, x) => acc + x, 0); // 10

// find / findIndex
[1, 2, 3].find(x => x > 1);      // 2
[1, 2, 3].findIndex(x => x > 1); // 1

// some / every
[1, 2, 3].some(x => x > 2);  // true
[1, 2, 3].every(x => x > 0); // true

// flat / flatMap
[[1, 2], [3, 4]].flat();       // [1, 2, 3, 4]
[1, 2].flatMap(x => [x, x*2]); // [1, 2, 2, 4]

// at (negative indexing)
[1, 2, 3].at(-1); // 3
```

---

### 2. Polyfills (Interview Must-Know!)

#### map Polyfill
```js
Array.prototype.myMap = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result.push(callback(this[i], i, this));
    }
  }
  return result;
};
```

#### filter Polyfill
```js
Array.prototype.myFilter = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
```

#### reduce Polyfill
```js
Array.prototype.myReduce = function(callback, initialValue) {
  let acc = initialValue;
  let startIndex = 0;
  
  if (acc === undefined) {
    acc = this[0];
    startIndex = 1;
  }
  
  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      acc = callback(acc, this[i], i, this);
    }
  }
  return acc;
};
```

---

### 3. Deep vs Shallow Copy

```js
// SHALLOW COPY - nested objects share reference
const original = { a: 1, nested: { b: 2 } };

const shallow1 = { ...original };
const shallow2 = Object.assign({}, original);

shallow1.nested.b = 999;
console.log(original.nested.b); // 999 - affected!

// DEEP COPY
// Method 1: JSON (loses functions, undefined, dates)
const deep1 = JSON.parse(JSON.stringify(original));

// Method 2: structuredClone (modern, keeps dates)
const deep2 = structuredClone(original);

// Method 3: Recursive
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, deepClone(v)])
  );
}
```

---

### 4. Object Methods

```js
// Object.freeze - immutable (shallow)
const frozen = Object.freeze({ a: 1 });
frozen.a = 2; // Silently fails (or throws in strict)

// Object.seal - can modify, can't add/delete
const sealed = Object.seal({ a: 1 });
sealed.a = 2;     // ✅ Works
sealed.b = 3;     // ❌ Fails
delete sealed.a;  // ❌ Fails

// Object.keys / values / entries
Object.keys({ a: 1, b: 2 });    // ['a', 'b']
Object.values({ a: 1, b: 2 });  // [1, 2]
Object.entries({ a: 1, b: 2 }); // [['a', 1], ['b', 2]]

// Object.fromEntries
Object.fromEntries([['a', 1], ['b', 2]]); // { a: 1, b: 2 }
```

---

### 5. Type Coercion: `==` vs `===`

```js
// === Strict equality (no type coercion)
1 === 1     // true
1 === '1'   // false
null === undefined // false

// == Loose equality (type coercion)
1 == '1'    // true (string converted to number)
null == undefined // true (special case)
0 == false  // true
'' == false // true

// Common gotchas
[] == false  // true
[] == ![]    // true (WAT!)
NaN == NaN   // false (NaN is not equal to anything)
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: Difference between map and forEach?**
`map` returns new array. `forEach` returns undefined.

**Q2: What does reduce do?**
Iterates array, accumulating values into single result.

**Q3: Difference between find and filter?**
`find` returns first match. `filter` returns all matches.

**Q4: What is shallow copy?**
Copy where nested objects share reference with original.

**Q5: How to deep clone an object?**
`JSON.parse(JSON.stringify())`, `structuredClone()`, or recursive function.

**Q6: Difference between `==` and `===`?**
`===` checks type and value. `==` coerces types before comparing.

**Q7: What does Object.freeze do?**
Makes object immutable (can't add, delete, or modify properties).

**Q8: Difference between freeze and seal?**
`freeze`: Can't modify. `seal`: Can modify existing, can't add/delete.

**Q9: How to check if array?**
`Array.isArray(value)` - most reliable method.

**Q10: What does flat() do?**
Flattens nested arrays: `[[1, 2], [3]].flat()` → `[1, 2, 3]`

---

### Medium/Hard (10 Questions)

**Q11: Implement map using reduce:**
```js
function mapWithReduce(arr, fn) {
  return arr.reduce((acc, val, i, arr) => {
    acc.push(fn(val, i, arr));
    return acc;
  }, []);
}
```

**Q12: Flatten nested array (any depth):**
```js
function flatten(arr) {
  return arr.reduce((acc, val) => 
    acc.concat(Array.isArray(val) ? flatten(val) : val), []);
}
// Or: arr.flat(Infinity)
```

**Q13: Output?**
```js
console.log([] == ![]);
```
**Answer**: `true`. `![]` → false, `[] == false` → `'' == 0` → `0 == 0` → true.

**Q14: Implement groupBy:**
```js
function groupBy(arr, key) {
  return arr.reduce((acc, obj) => {
    const group = obj[key];
    acc[group] = acc[group] || [];
    acc[group].push(obj);
    return acc;
  }, {});
}
```

**Q15: Output?**
```js
const obj = { a: 1 };
Object.freeze(obj);
obj.a = 2;
console.log(obj.a);
```
**Answer**: `1`. Assignment silently fails (freeze prevents modification).

**Q16: Implement unique (remove duplicates):**
```js
// Method 1: Set
const unique = arr => [...new Set(arr)];

// Method 2: filter
const unique = arr => arr.filter((v, i) => arr.indexOf(v) === i);

// Method 3: reduce
const unique = arr => arr.reduce((acc, v) => 
  acc.includes(v) ? acc : [...acc, v], []);
```

**Q17: Output?**
```js
const a = { x: 1 };
const b = { x: 1 };
console.log(a == b, a === b);
```
**Answer**: `false, false`. Objects compared by reference, not value.

**Q18: Implement pick (select properties):**
```js
function pick(obj, keys) {
  return keys.reduce((acc, key) => {
    if (key in obj) acc[key] = obj[key];
    return acc;
  }, {});
}
pick({ a: 1, b: 2, c: 3 }, ['a', 'c']); // { a: 1, c: 3 }
```

**Q19: Output?**
```js
[1, 2, 3].map(parseInt);
```
**Answer**: `[1, NaN, NaN]`. `map` passes (value, index, array). `parseInt(2, 1)` is NaN.

**Q20: Implement chunk:**
```js
function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
```

---

## 💻 Practical Challenges

### Challenge 1: Implement all Array Methods
```js
// forEach polyfill
Array.prototype.myForEach = function(cb) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) cb(this[i], i, this);
  }
};

// find polyfill
Array.prototype.myFind = function(cb) {
  for (let i = 0; i < this.length; i++) {
    if (i in this && cb(this[i], i, this)) return this[i];
  }
};
```

### Challenge 2: Object Utilities
```js
// omit (remove keys)
const omit = (obj, keys) => 
  Object.fromEntries(Object.entries(obj).filter(([k]) => !keys.includes(k)));

// merge deep
function mergeDeep(target, source) {
  for (const key in source) {
    if (source[key] instanceof Object && key in target) {
      mergeDeep(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Using `==` for comparison | Always use `===` |
| Shallow copying nested objects | Use deepClone |
| Forgetting map passes 3 args | Can cause issues with parseInt |
| Mutating arrays inside map | Use spread or new array |

---

## 🔗 What's Next
**Day 13**: Memory Management, Debounce, Throttle
