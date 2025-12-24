# **🔥 10 Tricky JavaScript Coding Tasks**

---

## **1️⃣ Output of this?**

```js
let a = 10;
let b = "10";

console.log(a + b);
console.log(a - b);
```

### ✔ Output

```
1010
0
```

### ✔ Explanation

* `+` → string concatenation
* `-` → converts both to numbers

---

## **2️⃣ Hoisting with var**

```js
console.log(x);
var x = 5;
```

### ✔ Output

```
undefined
```

### ✔ Explanation

`var x` is hoisted and initialized as `undefined`.

---

## **3️⃣ TDZ (Temporal Dead Zone)**

```js
console.log(y);
let y = 20;
```

### ✔ Output

```
ReferenceError
```

### ✔ Explanation

`let` is hoisted but *not initialized*, so it stays in TDZ.

---

## **4️⃣ Undefined vs Not Defined**

```js
let a;
console.log(a);
console.log(b);
```

### ✔ Output

```
undefined
ReferenceError
```

---

## **5️⃣ Boolean coercion**

```js
console.log(Boolean(" "));
console.log(Boolean("0"));
console.log(Boolean(0));
```

### ✔ Output

```
true
true
false
```

---

## **6️⃣ Tricky array + object**

```js
console.log([] + {});
console.log({} + []);
```

### ✔ Output

```
[object Object]
0
```

### ✔ Explanation

* `[] + {}` → string concatenation
* `{}` at start is treated like a block → `+[]` → converts to `0`

---

## **7️⃣ NaN behavior**

```js
console.log(NaN === NaN);
console.log(Number("hello"));
console.log(isNaN("hello"));
```

### ✔ Output

```
false
NaN
true
```

---

## **8️⃣ Assignment inside comparison**

```js
let x = 0;

if (x = 5) {
  console.log("YES");
} else {
  console.log("NO");
}
```

### ✔ Output

```
YES
```

### ✔ Explanation

`x = 5` assigns value 5 → truthy.

---

## **`9️⃣ Object keys coercion`**

```js
const a = {};
const b = {};

a[b] = 10;
a["[object Object]"] = 20;

console.log(a[b]);
```

### ✔ Output

```
20
```

### ✔ Explanation

Object keys convert to string → `[object Object]`.

---

## **🔟 const with objects**

```js
const obj = { n: 10 };
obj.n = 20;
obj = { n: 30 };

console.log(obj.n);
```

### ✔ Output

```
TypeError
```

### ✔ Explanation

You **can mutate** object properties but **cannot reassign** a const.

