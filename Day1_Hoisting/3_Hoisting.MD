# 🔥 **10 Intermediate JavaScript Coercion + Hoisting + Functions Questions**

---

# **1️⃣ Function Hoisting + TDZ + Coercion**

```js
console.log(sum);
console.log(sum(5, 5));
var sum = function(a, b) {
  return a + b;
};
```

### ✔ Output

```
undefined
TypeError: sum is not a function
```

### ✔ Why?

* `var sum` is hoisted → `undefined`
* calling `sum()` before assignment → `undefined(...)` → TypeError

---

# **2️⃣ Named Function Expression (NFE)**

```js
const fn = function test(x) {
  if (x > 0) return test(x - 1);
  return "done";
};

console.log(typeof test);
```

### ✔ Output

```
undefined
```

### ✔ Why?

`test` is **not** visible outside the function.
It exists only inside `fn`.

✔ `typeof` is a `safe` operator

If the variable does not exist (not even declared), typeof returns "undefined" instead of throwing an error.

---

# **3️⃣ Implicit Conversion in return**

```js
function f() {
  return
  {
    a: 10
  };
}

console.log(f());
```

### ✔ Output

```
undefined
```

### ✔ Why?

Automatic semicolon insertion inserts:

```js
return;
```

---

# **4️⃣ Hoisting inside nested functions**

```js
function a() {
  console.log(x);
  console.log(y);
  var x = 20;
  var y = 10;

  function b() {
    console.log(x);
    console.log(y);
    var x = 30;
  }
  b();
}
```

### ✔ Output

```
undefined
undefined
undefined
10
```

### ✔ Why?

Each function has its own `var x`, hoisted as `undefined`.

❗ Why no ReferenceError for y?

Because:

b() has no local y

`JS looks upward (scope chain)`

Finds y = 10 in function a that is outer scope


---

# **5️⃣ Coercion with functions**

```js
function x() { return 2; }
function y() { return 3; }

console.log(x + y);
```

### ✔ Output

```
"function x() { return 2; }function y() { return 3; }"
```

### ✔ Why?

Functions convert to **strings** when using `+`.

---

# **6️⃣ Function redefinition hoisting**

```js
function test() { return 1; }
var test = 5;
function test() { return 2; }

console.log(test);
```

### ✔ Output

```
5
```

### ✔ Why?

* Function declarations are hoisted **before** var.
* But later on, `var test = 5;` **overwrites** the function.

---

# **7️⃣ Nested scope + coercion**

```js
let a = 10;

function outer() {
  let a = "20";

  function inner() {
    console.log(+a + +a);
  }
  inner();
}

outer();
```

### ✔ Output

```
40
```

### ✔ Why?

`+a` converts `"10"` to number → 10 + 10 → 20.

---

# **`8️⃣ Hoisting + typeof + TDZ`**

```js
console.log(typeof x);
let x = 10;
```

### ✔ Output

```
ReferenceError
```

### ✔ Why?

`let` in TDZ → typeof does **not** save you.
(This is a famous interview trap.)

---

# **9️⃣ Function parameter shadowing**

```js
function f(x) {
  console.log(x);
  var x = 20;
  console.log(x);
}
f(5);
```

### ✔ Output

```
5
20
```

### ✔ Why?

Parameters act like `var x`.
Then `var x` again is ignored (same variable).
But assignment `x = 20` happens.


### ✔ How? Order inside functions

1. Parameter variables created and assigned argument values

2. Function declarations hoisted

3. var declarations hoisted (but no assignment)

4. Execution begins


If insist of Var, let used  
✔ Parameters are created first  
✔ Then let declarations are processed  
❌ You cannot redeclare a parameter using let  
let x conflicts with the parameter x. and throw error already declared

---

# **🔟 Object coercion + functions**

```js
const obj = {
  value: 10,
  valueOf() {
    return this.value + 5;
  }
};

console.log(obj + 5);
```

### ✔ Output

```
20
```

### ✔ Why?

`obj + 5`
→ calls `obj.valueOf()` → returns 15
→ 15 + 5 = 20
