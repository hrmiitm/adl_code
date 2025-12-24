# 🔥 Day 11: ES6+ Modern JavaScript Features

> **Goal**: Master modern JS syntax essential for interviews and production code.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Destructuring

```js
// Array destructuring
const [a, b, c] = [1, 2, 3];
const [first, ...rest] = [1, 2, 3, 4]; // first=1, rest=[2,3,4]
const [x, , z] = [1, 2, 3]; // Skip element: x=1, z=3

// Default values
const [a = 10, b = 20] = [1]; // a=1, b=20

// Object destructuring
const { name, age } = { name: 'Alice', age: 25 };
const { name: n, age: a } = person; // Rename

// Nested
const { address: { city } } = { address: { city: 'NYC' } };

// Function parameters
function greet({ name, age = 18 }) {
  console.log(`${name}, ${age}`);
}
```

---

### 2. Spread & Rest Operators

```js
// Spread: Expand iterable
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]

const obj1 = { a: 1 };
const obj2 = { ...obj1, b: 2 }; // { a: 1, b: 2 }

// Clone (shallow)
const arrCopy = [...arr1];
const objCopy = { ...obj1 };

// Rest: Collect remaining
function sum(...nums) {
  return nums.reduce((a, b) => a + b);
}
sum(1, 2, 3, 4); // 10

const { a, ...remaining } = { a: 1, b: 2, c: 3 };
// a = 1, remaining = { b: 2, c: 3 }
```

---

### 3. Optional Chaining & Nullish Coalescing

```js
// Optional chaining (?.)
const user = { profile: { name: 'Alice' } };
console.log(user?.profile?.name);   // 'Alice'
console.log(user?.settings?.theme); // undefined (no error!)

// With arrays and functions
arr?.[0];
func?.();

// Nullish coalescing (??)
const value = null ?? 'default';    // 'default'
const value2 = undefined ?? 'default'; // 'default'
const value3 = 0 ?? 'default';      // 0 (not nullish!)
const value4 = '' ?? 'default';     // '' (not nullish!)

// Compare with ||
const val1 = 0 || 'default';  // 'default' (0 is falsy)
const val2 = 0 ?? 'default';  // 0 (0 is not nullish)
```

---

### 4. ES6 Modules

```js
// Named exports
export const PI = 3.14159;
export function add(a, b) { return a + b; }

// Default export
export default class Calculator { }

// Import
import Calculator from './calc.js';
import { PI, add } from './math.js';
import * as math from './math.js';
import { add as addition } from './math.js';
```

---

### 5. Default Parameters

```js
// Default values
function greet(name = 'Guest', greeting = 'Hello') {
  return `${greeting}, ${name}!`;
}
greet();           // "Hello, Guest!"
greet('Alice');    // "Hello, Alice!"
greet(undefined, 'Hi'); // "Hi, Guest!"

// Expression as default
function getDefault() { return 10; }
function foo(x = getDefault()) { return x; }

// Destructured defaults
function setup({ port = 3000, host = 'localhost' } = {}) {
  console.log(`${host}:${port}`);
}
```

---

### 6. Template Literals

```js
const name = 'Alice';
const greeting = `Hello, ${name}!`;

// Multi-line
const html = `
  <div>
    <h1>${title}</h1>
    <p>${content}</p>
  </div>
`;

// Tagged templates
function highlight(strings, ...values) {
  return strings.reduce((acc, str, i) => 
    `${acc}${str}<mark>${values[i] || ''}</mark>`, '');
}
const result = highlight`Hello ${name}, you are ${age}`;
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is destructuring?**
Extracting values from arrays/objects into distinct variables using concise syntax.

**Q2: Difference between spread and rest?**
Spread expands an iterable: `[...arr]`
Rest collects remaining: `function(...args)`

**Q3: What does optional chaining do?**
Safely access nested properties without checking each level: `obj?.prop?.value`

**Q4: Difference between `||` and `??`?**
`||`: Returns right if left is falsy (0, '', false, null, undefined)
`??`: Returns right only if left is null/undefined

**Q5: Can you use spread to deep clone objects?**
No, spread creates shallow copies. Nested objects are still referenced.

**Q6: What are default parameters?**
Function parameters with fallback values when arguments are undefined.

**Q7: How do named vs default exports differ?**
Named: Multiple exports, must use exact name. Default: One per file, import any name.

**Q8: What is a tagged template literal?**
A function that processes template literal: `` tag`string ${value}` ``

**Q9: When is default parameter value used?**
When argument is `undefined` (not `null` or other falsy values).

**Q10: Can you destructure in function parameters?**
Yes: `function fn({ name, age }) { }`

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
const [a, b = 2] = [1, undefined];
console.log(a, b);
```
**Answer**: `1, 2`. `undefined` triggers default.

**Q12: Output?**
```js
const { a: x = 10 } = { a: undefined };
console.log(x);
```
**Answer**: `10`. Rename to `x`, default for undefined.

**Q13: Output?**
```js
console.log(0 || 'a');
console.log(0 ?? 'a');
```
**Answer**: `'a'`, `0`. `||` treats 0 as falsy, `??` only checks null/undefined.

**Q14: Shallow vs deep copy:**
```js
const obj = { a: { b: 1 } };
const shallow = { ...obj };
shallow.a.b = 2;
console.log(obj.a.b);
```
**Answer**: `2`. Nested objects are shared.

**Q15: Output?**
```js
const fn = ({ a, b } = { a: 1, b: 2 }) => a + b;
console.log(fn());
console.log(fn({ a: 5 }));
```
**Answer**: `3`, `NaN`. Second call has `b` undefined → NaN.

**Q16: Deep clone methods:**
```js
// Method 1: JSON (loses functions, dates)
JSON.parse(JSON.stringify(obj));

// Method 2: structuredClone (modern)
structuredClone(obj);

// Method 3: Recursive function
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  const copy = Array.isArray(obj) ? [] : {};
  for (let key in obj) copy[key] = deepClone(obj[key]);
  return copy;
}
```

**Q17: Output?**
```js
const user = null;
console.log(user?.name ?? 'Anonymous');
```
**Answer**: `'Anonymous'`. Optional chain returns undefined, ?? provides default.

**Q18: Output?**
```js
const { length } = 'hello';
console.log(length);
```
**Answer**: `5`. Strings have length property.

**Q19: Output?**
```js
const arr = [1, 2, 3];
const [, ...rest] = arr;
console.log(rest);
```
**Answer**: `[2, 3]`. Skipped first element.

**Q20: Merge objects with spread:**
```js
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 };
console.log(merged);
```
**Answer**: `{ a: 1, b: 3, c: 4 }`. Later properties overwrite.

---

## 💻 Practical Challenges

### Challenge 1: Swap Variables
```js
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2, 1
```

### Challenge 2: Extract Nested Data
```js
const data = {
  user: { name: 'Alice', settings: { theme: 'dark' } }
};
const { user: { name, settings: { theme } } } = data;
console.log(name, theme); // 'Alice', 'dark'
```

### Challenge 3: Function with Options Object
```js
function createUser({ 
  name = 'Guest', 
  role = 'user', 
  active = true 
} = {}) {
  return { name, role, active };
}

createUser(); // { name: 'Guest', role: 'user', active: true }
createUser({ name: 'Admin', role: 'admin' });
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Using `||` for numeric defaults | Use `??` (0 and '' are valid) |
| Thinking spread deep clones | It's shallow |
| Forgetting `= {}` in param destructure | Throws on undefined |
| Confusing spread with rest | Context matters |

---

## 🔗 What's Next
**Day 12**: Arrays & Objects - Deep Dive + Polyfills
