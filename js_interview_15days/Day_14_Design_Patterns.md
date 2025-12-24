# 🔥 Day 14: Design Patterns in JavaScript

> **Goal**: Master essential design patterns used in production JavaScript.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. Module Pattern

**Purpose**: Encapsulate private state, expose public API.

```js
const calculator = (function() {
  // Private
  let result = 0;
  
  function validate(n) {
    return typeof n === 'number';
  }
  
  // Public API
  return {
    add(n) { 
      if (validate(n)) result += n; 
      return this; 
    },
    subtract(n) { 
      if (validate(n)) result -= n; 
      return this; 
    },
    getResult() { return result; },
    reset() { result = 0; return this; }
  };
})();

calculator.add(5).subtract(2).getResult(); // 3
console.log(calculator.result); // undefined (private!)
```

---

### 2. Singleton Pattern

**Purpose**: Ensure only one instance exists.

```js
const Database = (function() {
  let instance;
  
  function createInstance() {
    return {
      connection: 'mongodb://localhost',
      query(sql) { console.log('Executing:', sql); }
    };
  }
  
  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    }
  };
})();

const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2); // true

// ES6 Class Version
class Singleton {
  static instance;
  
  constructor() {
    if (Singleton.instance) return Singleton.instance;
    Singleton.instance = this;
  }
}
```

---

### 3. Factory Pattern

**Purpose**: Create objects without specifying exact class.

```js
// Simple Factory
function createUser(type) {
  const users = {
    admin: { role: 'admin', permissions: ['read', 'write', 'delete'] },
    user: { role: 'user', permissions: ['read'] },
    guest: { role: 'guest', permissions: [] }
  };
  return { ...users[type], createdAt: Date.now() };
}

const admin = createUser('admin');
const guest = createUser('guest');

// Factory with constructors
class Car { constructor(make) { this.make = make; } }
class Truck { constructor(make) { this.make = make; } }

function VehicleFactory(type, make) {
  switch (type) {
    case 'car': return new Car(make);
    case 'truck': return new Truck(make);
    default: throw new Error('Unknown type');
  }
}
```

---

### 4. Observer Pattern (Pub/Sub)

**Purpose**: One-to-many dependency, notify subscribers of changes.

```js
class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(event, callback) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(callback);
    return this;
  }
  
  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
    return this;
  }
  
  emit(event, ...args) {
    if (!this.events[event]) return;
    this.events[event].forEach(cb => cb(...args));
    return this;
  }
  
  once(event, callback) {
    const wrapper = (...args) => {
      callback(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
    return this;
  }
}

// Usage
const emitter = new EventEmitter();
emitter.on('data', (data) => console.log('Received:', data));
emitter.emit('data', { message: 'Hello' });
```

---

### 5. Decorator Pattern

**Purpose**: Add behavior to objects dynamically.

```js
// Function decorator
function withLogging(fn) {
  return function(...args) {
    console.log(`Calling ${fn.name} with`, args);
    const result = fn.apply(this, args);
    console.log(`Result:`, result);
    return result;
  };
}

function add(a, b) { return a + b; }
const loggedAdd = withLogging(add);
loggedAdd(2, 3); // Logs call and result

// Class method decorator (ES proposal)
function readonly(target, key, descriptor) {
  descriptor.writable = false;
  return descriptor;
}
```

---

### 6. Strategy Pattern

**Purpose**: Define family of algorithms, make them interchangeable.

```js
// Strategies
const strategies = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b
};

// Context
class Calculator {
  constructor(strategy = 'add') {
    this.strategy = strategies[strategy];
  }
  
  setStrategy(strategy) {
    this.strategy = strategies[strategy];
  }
  
  calculate(a, b) {
    return this.strategy(a, b);
  }
}

const calc = new Calculator();
calc.calculate(5, 3); // 8
calc.setStrategy('multiply');
calc.calculate(5, 3); // 15
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is the Module pattern?**
Uses IIFE and closures to create private state with a public API.

**Q2: What is a Singleton?**
Pattern ensuring only one instance of a class exists throughout the application.

**Q3: What is the Factory pattern?**
Creates objects without exposing creation logic, using a common interface.

**Q4: What is the Observer pattern?**
Defines one-to-many dependency where subjects notify observers of state changes.

**Q5: What is Pub/Sub?**
Publisher-Subscriber pattern where publishers emit events, subscribers listen without direct coupling.

**Q6: When would you use Module pattern?**
When you need private variables and methods with a clean public API.

**Q7: When would you use Singleton?**
Database connections, configuration objects, logging - when one instance should be shared.

**Q8: When would you use Factory?**
Creating objects whose exact type is determined at runtime.

**Q9: What is a Decorator in JavaScript?**
A function or pattern that adds behavior to objects or functions without modifying them.

**Q10: What is the Strategy pattern?**
Defines a family of algorithms that can be swapped at runtime.

---

### Medium/Hard (10 Questions)

**Q11: Implement EventEmitter with namespaced events:**
```js
class EventEmitter {
  constructor() { this.events = {}; }
  
  on(event, cb) {
    (this.events[event] ??= []).push(cb);
  }
  
  emit(event, ...args) {
    // Emit exact match
    this.events[event]?.forEach(cb => cb(...args));
    // Emit wildcard
    this.events['*']?.forEach(cb => cb(event, ...args));
  }
}
```

**Q12: Why use closure in Module pattern?**
Closures allow inner functions to access outer scope, keeping private variables protected even after IIFE returns.

**Q13: Implement mixin pattern:**
```js
const canFly = {
  fly() { console.log(`${this.name} is flying`); }
};

const canSwim = {
  swim() { console.log(`${this.name} is swimming`); }
};

class Duck {
  constructor(name) { this.name = name; }
}

Object.assign(Duck.prototype, canFly, canSwim);
new Duck('Donald').fly(); // Donald is flying
```

**Q14: Implement lazy Singleton:**
```js
class DB {
  static #instance;
  
  static getInstance() {
    if (!this.#instance) {
      this.#instance = new DB();
    }
    return this.#instance;
  }
  
  constructor() {
    if (DB.#instance) throw new Error('Use getInstance()');
  }
}
```

**Q15: Implement chain of responsibility:**
```js
class Handler {
  setNext(handler) {
    this.next = handler;
    return handler;
  }
  
  handle(request) {
    if (this.next) return this.next.handle(request);
    return null;
  }
}

class AuthHandler extends Handler {
  handle(req) {
    if (!req.auth) return 'Unauthorized';
    return super.handle(req);
  }
}
```

**Q16: Implement Proxy pattern for caching:**
```js
function createCachedAPI(api) {
  const cache = new Map();
  
  return new Proxy(api, {
    get(target, prop) {
      if (typeof target[prop] === 'function') {
        return async (...args) => {
          const key = `${prop}:${JSON.stringify(args)}`;
          if (!cache.has(key)) {
            cache.set(key, await target[prop](...args));
          }
          return cache.get(key);
        };
      }
      return target[prop];
    }
  });
}
```

**Q17: Module pattern vs ES6 modules?**
Module pattern: Runtime, uses closures. ES6 modules: Static, file-based, better tooling support.

**Q18: Implement Object Pool:**
```js
class ObjectPool {
  constructor(create, max = 10) {
    this.pool = [];
    this.create = create;
    this.max = max;
  }
  
  acquire() {
    return this.pool.length ? this.pool.pop() : this.create();
  }
  
  release(obj) {
    if (this.pool.length < this.max) this.pool.push(obj);
  }
}
```

**Q19: Implement Facade pattern:**
```js
// Complex subsystems
class CPU { start() { console.log('CPU starting'); } }
class Memory { load() { console.log('Memory loading'); } }
class HardDrive { read() { console.log('HD reading'); } }

// Facade
class Computer {
  constructor() {
    this.cpu = new CPU();
    this.memory = new Memory();
    this.hd = new HardDrive();
  }
  
  start() {
    this.cpu.start();
    this.memory.load();
    this.hd.read();
    console.log('Computer started');
  }
}
```

**Q20: Implement Command pattern:**
```js
class Command {
  execute() {}
  undo() {}
}

class AddCommand extends Command {
  constructor(receiver, value) {
    super();
    this.receiver = receiver;
    this.value = value;
  }
  execute() { this.receiver.value += this.value; }
  undo() { this.receiver.value -= this.value; }
}
```

---

## 💻 Practical Challenges

### Challenge 1: Build Pub/Sub System
```js
const PubSub = {
  events: {},
  subscribe(event, fn) { 
    (this.events[event] ??= []).push(fn);
    return () => this.unsubscribe(event, fn);
  },
  unsubscribe(event, fn) {
    this.events[event] = this.events[event]?.filter(f => f !== fn);
  },
  publish(event, data) {
    this.events[event]?.forEach(fn => fn(data));
  }
};
```

### Challenge 2: Create Store (Redux-like)
```js
function createStore(reducer, initial) {
  let state = initial;
  let listeners = [];
  
  return {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action);
      listeners.forEach(fn => fn());
    },
    subscribe(fn) {
      listeners.push(fn);
      return () => listeners = listeners.filter(l => l !== fn);
    }
  };
}
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Overusing Singleton | Can make testing hard |
| Not cleaning up observers | Memory leaks |
| Complex factory logic | Keep it simple |
| Mixing patterns incorrectly | Understand each first |

---

## 🔗 What's Next
**Day 15**: Interview Revision & Mock
