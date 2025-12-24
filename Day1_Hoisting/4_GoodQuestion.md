# ✅ **FIRST: Understand A Good question fully**

### **Code:**

```js
globalThis.score = 40;

const player = {
  score: 60,
  getScore: function () {
    console.log(this.score);

    function evaluate() {
      console.log(this.score);

      var score = 80;

      function adjust() {
        console.log(score);
      }
      return adjust;
    }

    return evaluate();
  },
};

const result = player.getScore();
result();
```

---

# 🔥 **STEP-BY-STEP EXECUTION**

---

## **STEP 1 → globalThis.score = 40**

This means:

* In browsers → `window.score = 40`
* In Node → `global.score = 40`

---

## **STEP 2 → Call**

```js
const result = player.getScore();
```

Now `getScore` executes with:

```
this = player
```

Because it is called like:

```
player.getScore()
```

---

## **STEP 3 → First console.log(this.score)**

`this` here refers to the `player` object.

```
player.score = 60
```

### ✅ First output:

```
60
```

---

## **STEP 4 → Inside getScore(), evaluate() is called**

IMPORTANT: `evaluate()` is called **as a normal function**, **not as a method of the object**.

```js
return evaluate();
```

This means:

```
this = globalThis
```

inside `evaluate()`.

---

## **STEP 5 → Second console.log(this.score)**

Because inside `evaluate()`:

* `this` is global
* globalThis.score = 40

### ✅ Second output:

```
40
```

---

## **STEP 6 → Now inside evaluate():**

```js
var score = 80;
```

* Because of **hoisting**, internally JavaScript does:

```
var score;   // hoisted with undefined
console.log(this.score);
score = 80;
```

But this hoisting **does not affect the earlier output**, because `this.score` is not `score`.
It is `globalThis.score`.

---

## **STEP 7 → evaluate() returns adjust()**

So earlier:

```js
const result = player.getScore();
```

means:

```js
result = adjust;
```

---

## STEP 8 → Call result()

```js
result();
```

Inside `adjust()`:

```js
console.log(score);
```

This `score` is the **local variable inside evaluate()**, because of closure.

That score = 80 (after assignment)

### ✅ Third output:

```
80
```

---

# 🎉 **FINAL OUTPUT**

```
60
40
80
```

This is the correct reasoning.

---

# ⭐ WHY IT IS CONFUSING?

Because three different things happen:

### 1️⃣ **Method call → this = player**

### 2️⃣ **Normal function call → this = global**

### 3️⃣ **Closure captures "score" from evaluate(), NOT from global or player**

---

# ⚡ NOW I WILL CREATE 5 SIMILAR TRICK QUESTIONS

—to test your understanding and remove confusion.

---

# 🧩 **QUESTION 1 (Confusing this + var)**

```js
var score = 50;

const obj = {
  score: 70,
  get: function () {
    console.log(this.score);

    function inner() {
      console.log(this.score);
    }

    return inner;
  }
};

const fn = obj.get();
fn();
```

### **OUTPUT**

```
70
50
```

### **WHY?**

* First → method call → this = obj → 70
* Second → normal call → this = global → 50

---

# 🧩 **QUESTION 2 (var hoisting inside nested)**

```js
globalThis.x = 5;

function test() {
  console.log(x);

  var x = 20;

  function inner() {
    console.log(x);
  }

  inner();
}

test();
```

### **OUTPUT**

```
undefined
20
```

### **WHY?**

* `var x` is hoisted inside test → undefined
* inner sees parent's x = 20

---

# 🧩 **QUESTION 3 (closure + shadowing)**

```js
var a = 10;

function outer() {
  console.log(a);

  var a = 20;

  return function inner() {
    console.log(a);
  };
}

outer()();
```

### **OUTPUT**

```
undefined
20
```

Inside outer:

* `var a` hoisted → undefined
* inner closes over a = 20

---

# 🧩 **QUESTION 4 (this changes inside inner)**

```js
var num = 100;

const x = {
  num: 200,
  print: function () {
    console.log(this.num);

    return function () {
      console.log(this.num);
    };
  }
};

const fn = x.print();
fn();
```

### **OUTPUT**

```
200
100
```

---

# 🧩 **QUESTION 5 (super evil one)**

```js
var val = 1;

const obj = {
  val: 2,
  run() {
    console.log(this.val);

    function step() {
      console.log(this.val);
      var val = 3;
      console.log(val);
    }

    step();
  }
};

obj.run();
```

### **OUTPUT**

```
2
1
3
```

### **WHY?**

* step() is normal call → this = global → val = 1
* inner var val = 3 prints 3

