# 🔥 Day 5: The `this` Keyword Deep Dive

> **Goal**: Master `this` binding rules - a top interview topic that trips up most candidates.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. The Four Rules of `this`

#### Rule 1: Default Binding
```js
function showThis() {
  console.log(this);
}
showThis(); 
// Non-strict: window (global object)
// Strict mode: undefined
```

#### Rule 2: Implicit Binding
```js
const obj = {
  name: 'JavaScript',
  greet() {
    console.log(this.name);
  }
};
obj.greet(); // "JavaScript" - this = obj
```

#### Rule 3: Explicit Binding (call, apply, bind)
```js
function greet() {
  console.log(this.name);
}
const person = { name: 'Alice' };

greet.call(person);  // "Alice"
greet.apply(person); // "Alice"
const boundGreet = greet.bind(person);
boundGreet();        // "Alice"
```

#### Rule 4: `new` Binding
```js
function Person(name) {
  this.name = name;
}
const p = new Person('Bob');
console.log(p.name); // "Bob" - this = new object
```

### Priority Order
```
new > explicit (call/apply/bind) > implicit (obj.method) > default
```

---

### 2. `this` in Different Contexts

#### Global Context
```js
console.log(this); // window (browser) / global (Node)
```

#### Object Method
```js
const obj = {
  name: 'JS',
  getName() { return this.name; }
};
obj.getName(); // "JS"

// ⚠️ Lost binding
const fn = obj.getName;
fn(); // undefined (strict) or window.name (non-strict)
```

#### Arrow Functions (Lexical `this`)
```js
const obj = {
  name: 'JS',
  // Arrow inherits this from surrounding scope
  getName: () => this.name,
  getNameRegular() {
    const inner = () => this.name; // Works! Inherits from getNameRegular
    return inner();
  }
};
obj.getName();        // undefined (this = window)
obj.getNameRegular(); // "JS"
```

#### Event Handlers
```js
const button = document.querySelector('button');

// Regular function: this = element
button.addEventListener('click', function() {
  console.log(this); // <button>
});

// Arrow: this = surrounding scope
button.addEventListener('click', () => {
  console.log(this); // window
});
```

#### Classes
```js
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log(`Hi, I'm ${this.name}`);
  }
  greetArrow = () => {
    console.log(`Hi, I'm ${this.name}`);
  }
}

const p = new Person('Alice');
p.greet(); // "Hi, I'm Alice"

const greet = p.greet;
greet(); // undefined (lost binding)

const greetArrow = p.greetArrow;
greetArrow(); // "Hi, I'm Alice" (arrow bound in constructor)
```

---

### 3. Common `this` Gotchas

```js
// Gotcha 1: Callback loses this
const obj = {
  name: 'JS',
  delayedGreet() {
    setTimeout(function() {
      console.log(this.name); // undefined!
    }, 100);
  }
};

// Fix 1: Arrow function
setTimeout(() => console.log(this.name), 100);

// Fix 2: Save this
const self = this;
setTimeout(function() { console.log(self.name); }, 100);

// Fix 3: bind
setTimeout(function() { console.log(this.name); }.bind(this), 100);
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is `this` in JavaScript?**
A reference to the object that is executing the current function. Its value depends on HOW the function is called, not where it's defined.

**Q2: What are the four binding rules for `this`?**
1. Default: global object (undefined in strict)
2. Implicit: object calling the method
3. Explicit: call/apply/bind
4. new: newly created object

**Q3: How do arrow functions handle `this`?**
Arrow functions don't have their own `this`. They inherit `this` from the enclosing lexical scope.

**Q4: What's the difference between `call` and `apply`?**
`call(obj, arg1, arg2)` - arguments listed separately
`apply(obj, [arg1, arg2])` - arguments as array

**Q5: What does `bind` return?**
A new function with `this` permanently set to the provided value.

**Q6: Can you change `this` in an arrow function using call/apply/bind?**
No. Arrow functions ignore explicit binding. Their `this` is always lexical.

**Q7: What is `this` inside a callback function?**
Usually `undefined` (strict) or global object. The callback loses the implicit binding.

**Q8: What is `this` in a constructor?**
The newly created object being constructed.

**Q9: What is the priority order of `this` binding?**
`new` > explicit (call/apply/bind) > implicit (obj.method) > default

**Q10: How to preserve `this` in callbacks?**
Arrow functions, `.bind()`, or saving `this` to a variable (const self = this).

---

### Medium/Hard (10 Questions)

**Q11: Output?**
```js
const obj = {
  name: 'Obj',
  inner: {
    name: 'Inner',
    getName() { return this.name; }
  }
};
console.log(obj.inner.getName());
```
**Answer**: `"Inner"`. `this` refers to the immediate calling object.

**Q12: Output?**
```js
const obj = { name: 'JS' };
function greet() { console.log(this.name); }
setTimeout(greet.bind(obj), 100);
```
**Answer**: `"JS"`. `bind` permanently fixes `this`.

**Q13: Output?**
```js
const obj = {
  count: 0,
  increment: () => { this.count++; }
};
obj.increment();
console.log(obj.count);
```
**Answer**: `0`. Arrow function uses outer `this` (window), not `obj`.

**Q14: Output?**
```js
function Foo() {
  this.x = 1;
  return { x: 2 };
}
console.log(new Foo().x);
```
**Answer**: `2`. Returning an object from constructor overrides `this`.

**Q15: Output?**
```js
const btn = {
  text: 'Click',
  click() { console.log(this.text); }
};
const handler = btn.click;
handler();
```
**Answer**: `undefined`. Context lost when extracting method.

**Q16: Fix this code:**
```js
class Counter {
  constructor() { this.count = 0; }
  increment() { this.count++; }
}
const c = new Counter();
document.onclick = c.increment; // Doesn't work!
```
**Fix**: `document.onclick = c.increment.bind(c);` or use arrow function.

**Q17: Output?**
```js
const a = {
  name: 'A',
  getName: function() { return this.name; }
};
const b = { name: 'B', getName: a.getName };
console.log(b.getName());
```
**Answer**: `"B"`. Implicit binding - `this` is the calling object.

**Q18: Output?**
```js
function foo() {
  console.log(this.a);
}
var a = 2;
const obj = { a: 3, foo };
const bar = obj.foo;
bar();
```
**Answer**: `2` (non-strict, global `a`) or `undefined` (strict mode).

**Q19: Output?**
```js
const obj = {
  x: 10,
  getX() { return this.x; },
  getXArrow: () => this.x
};
console.log(obj.getX(), obj.getXArrow());
```
**Answer**: `10, undefined`. Arrow uses outer `this` (window.x doesn't exist).

**Q20: Output?**
```js
class A {
  static getName = () => this.name;
}
class B extends A {}
console.log(B.getName());
```
**Answer**: `"A"`. Arrow captures `this` at definition time (class A).

---

## 💻 Practical Challenges

### Challenge 1: Fix Lost Context
```js
const timer = {
  seconds: 0,
  start() {
    setInterval(function() {
      this.seconds++; // Broken!
      console.log(this.seconds);
    }, 1000);
  }
};
```
<details><summary>Solution</summary>

```js
// Fix 1: Arrow function
setInterval(() => { this.seconds++; console.log(this.seconds); }, 1000);

// Fix 2: bind
setInterval(function() { this.seconds++; }.bind(this), 1000);
```
</details>

### Challenge 2: Implement bind polyfill
```js
Function.prototype.myBind = function(context, ...args) {
  const fn = this;
  return function(...moreArgs) {
    return fn.apply(context, [...args, ...moreArgs]);
  };
};
```

### Challenge 3: Method Borrowing
```js
const calculator = {
  numbers: [1, 2, 3],
  sum() { return this.numbers.reduce((a, b) => a + b, 0); }
};
const data = { numbers: [10, 20, 30] };
// Use calculator.sum with data's numbers
console.log(calculator.sum.call(data)); // 60
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Thinking arrow `this` can be changed | Arrow `this` is lexical, unchangeable |
| Extracting methods without binding | Use `.bind()` or arrow functions |
| Using arrow for object methods | Regular functions better for methods |
| Assuming `this` in callback | Callbacks lose implicit binding |

---

## 🔗 What's Next
**Day 6**: call, apply, bind + Polyfills
