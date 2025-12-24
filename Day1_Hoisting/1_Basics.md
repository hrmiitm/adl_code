# **🚀 JavaScript Variables, Datatypes & Type Conversion (Interview-Level Notes)**

---

# **1️⃣ Variables in JavaScript**

### **Keywords**

| Keyword | Scope           | Reassign?            | Hoisting                             | Notes                                                     |
| ------- | --------------- | -------------------- | ------------------------------------ | --------------------------------------------------------- |
| `var`   | Function-scoped | Yes                  | Hoisted (initialized as *undefined*) | Avoid in modern JS                                        |
| `let`   | Block-scoped    | Yes                  | Hoisted (not initialized → TDZ)      | Preferred for mutable variables                           |
| `const` | Block-scoped    | No (cannot reassign) | Hoisted (TDZ)                        | Value cannot be changed, but objects/arrays are *mutable* |

---

## **🔍 Key Interview Points**

### **Temporal Dead Zone (TDZ)**

* Variables declared with `let` and `const` exist from start of `block` but can’t be accessed before their declaration.
* Accessing them before initialization → **ReferenceError**.

### **`var` problems**

* Function-scoped (unexpected behavior in loops)
* Hoisted + initialized to `undefined`
* `Allows redeclaration`

### **`const` with objects**

```js
const user = { name: "Hritik" };
user.name = "Roshan"; // allowed
user = {};            // ❌ TypeError
```

---

# **2️⃣ JavaScript Data Types**

### **Primitive Types (7)**

| Type        | Example                                  |
| ----------- | ---------------------------------------- |
| `string`    | `"hello"`                                |
| `number`    | `10`, `3.14`, `NaN`, `Infinity`          |
| `bigint`    | `10n`                                    |
| `boolean`   | `true`                                   |
| `undefined` | default value of uninitialized variables |
| `null`      | intentional empty value                  |
| `symbol`    | unique identifiers                       |

### **Non-Primitive (Reference Type)**

* **Object** → arrays, functions, date, etc.

### **Important Notes**

* `typeof null` → **"object"** (JS bug)
* `NaN` → Not a Number but type is **number**
* Arrays → type **object**
* Functions → type **function** `(special object)`

---

# **3️⃣ Type Conversion**

There are **two** types:

## **A. Implicit Conversion (Type Coercion)**

JS automatically converts types.

### **String coercion**

```js
"5" + 3    // "53"
5 + ""     // "5"
```

### **Number coercion**

```js
"5" - 1    // 4
"5" * 2    // 10
"5a" * 2   // NaN
```

### **Boolean coercion**

Falsy values:

```js
false, 0, -0, "", null, undefined, NaN
```

Everything else is **truthy**, including `"0"` and `" "`.

---

## **B. Explicit Conversion**

### **String Conversion**

```js
String(10)     // "10"
(10).toString() // "10"
```

### **Number Conversion**

```js
Number("10")     // 10
parseInt("10px") // 10
parseFloat("4.5") // 4.5
Number("")        // 0
Number(true)      // 1
```

### **Boolean Conversion**

```js
Boolean(0)        // false
Boolean("0")      // true
Boolean(" ")      // true
Boolean(null)     // false
```

---

# **4️⃣ Interview Tricky Questions**

### **Q1: What is hoisting?**

* JS moves declarations to the top of scope.
* `var` → hoisted + initialized as undefined
* `let` / `const` → hoisted but in TDZ → error on access

---

### **Q2: What is difference between `==` and `===`?**

* `==` → allows type coercion
* `===` → strict, no conversion

Example:

```js
0 == "0"   // true
0 === "0"  // false
```

---

### **Q3: Why does this happen?**

```js
console.log([] + {}); // "[object Object]"
console.log({} + []); // 0  (in some engines)
```

Because `+` operator tries **string conversion** unless both are numbers.

---

### **Q4: What is `NaN === NaN`?**

```js
NaN === NaN // false
```

NaN is the only value **not equal to itself**.
Check using:

```js
Number.isNaN(x)
```

---

### **Q5: `typeof null`?**

```js
typeof null // "object"
```

Historical JS bug that cannot be fixed due to backward compatibility.

---

# **5️⃣ Summary Cheat Sheet**

### **Variables**

* `var` → function scope, avoid
* `let` → block scope
* `const` → block scope, no reassignment

### **Data Types**

* Primitive: string, number, boolean, bigint, undefined, null, symbol
* Non-primitive: object

### **Conversions**

* Implicit: JS auto converts
* Explicit: Number(), String(), Boolean()

---