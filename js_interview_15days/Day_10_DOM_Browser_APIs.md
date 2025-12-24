# 🔥 Day 10: DOM & Browser APIs

> **Goal**: Master DOM manipulation, event handling, and event delegation.

---

## 📋 Daily Study Checklist
- [ ] Read theory section (30 min)
- [ ] Complete coding exercises (45 min)
- [ ] Answer 20 interview questions (45 min)
- [ ] Review and revise (30 min)

---

## 📚 Core Theory

### 1. DOM Traversal

```js
// Selecting elements
document.getElementById('id');
document.querySelector('.class');
document.querySelectorAll('div');

// Traversing
element.parentNode;
element.children;           // HTMLCollection (live)
element.childNodes;         // NodeList (includes text nodes)
element.firstElementChild;
element.lastElementChild;
element.nextElementSibling;
element.previousElementSibling;

// Finding
element.closest('.parent'); // Finds nearest ancestor matching selector
element.contains(child);    // Boolean
```

---

### 2. Event Bubbling & Capturing

```
           ┌─────────────────────────────┐
           │         DOCUMENT            │
           │  ┌───────────────────────┐  │
           │  │        BODY           │  │
           │  │  ┌─────────────────┐  │  │
           │  │  │      DIV        │  │  │
           │  │  │  ┌───────────┐  │  │  │
           │  │  │  │  BUTTON   │  │  │  │
           │  │  │  │  (click)  │  │  │  │
           │  │  │  └───────────┘  │  │  │
           │  │  └─────────────────┘  │  │
           │  └───────────────────────┘  │
           └─────────────────────────────┘

CAPTURING (down): document → body → div → button
BUBBLING (up):    button → div → body → document
```

```js
// Default: bubbling (false)
element.addEventListener('click', handler);

// Capturing phase
element.addEventListener('click', handler, true);
element.addEventListener('click', handler, { capture: true });
```

---

### 3. Event Delegation

**Why?** Instead of adding listeners to many elements, add ONE to parent.

```js
// ❌ Inefficient: listener on each item
document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('click', handleClick);
});

// ✅ Efficient: delegate to parent
document.getElementById('list').addEventListener('click', e => {
  if (e.target.matches('.item')) {
    handleClick(e);
  }
});
```

**Benefits:**
- Less memory (fewer listeners)
- Works with dynamic elements
- Better performance

---

### 4. preventDefault vs stopPropagation

```js
// preventDefault: Stop default browser behavior
form.addEventListener('submit', e => {
  e.preventDefault(); // Don't submit form
});

link.addEventListener('click', e => {
  e.preventDefault(); // Don't navigate
});

// stopPropagation: Stop event bubbling/capturing
child.addEventListener('click', e => {
  e.stopPropagation(); // Parent won't receive event
});

// stopImmediatePropagation: Stop other handlers on same element too
element.addEventListener('click', e => {
  e.stopImmediatePropagation();
});
```

---

### 5. Web Storage APIs

```js
// localStorage: Persists until cleared
localStorage.setItem('key', 'value');
localStorage.getItem('key');
localStorage.removeItem('key');
localStorage.clear();

// sessionStorage: Clears when tab closes
sessionStorage.setItem('key', 'value');

// Storing objects
localStorage.setItem('user', JSON.stringify({ name: 'Alice' }));
const user = JSON.parse(localStorage.getItem('user'));
```

---

## 🎯 Interview Questions

### Easy/Conceptual (10 Questions)

**Q1: What is event bubbling?**
When an event triggers, it starts at the target element and bubbles up through ancestors to the document.

**Q2: What is event capturing?**
The opposite of bubbling - event travels down from document to target element.

**Q3: What is event delegation?**
Attaching a single event listener to a parent element to handle events on its children.

**Q4: Difference between preventDefault and stopPropagation?**
`preventDefault`: Stops default browser action (form submit, link navigation).
`stopPropagation`: Stops event from bubbling/capturing to other elements.

**Q5: What is the event.target?**
The element that actually triggered the event (even if listener is on parent).

**Q6: What is event.currentTarget?**
The element that the event listener is attached to.

**Q7: How to add event listener for capturing phase?**
`element.addEventListener('click', handler, true)` or `{ capture: true }`.

**Q8: Why use event delegation?**
Memory efficiency, works with dynamic elements, single point of control.

**Q9: Difference between localStorage and sessionStorage?**
`localStorage`: Persists forever. `sessionStorage`: Cleared when tab closes.

**Q10: How to store objects in localStorage?**
`JSON.stringify()` to store, `JSON.parse()` to retrieve.

---

### Medium/Hard (10 Questions)

**Q11: Output when clicking button?**
```js
document.body.addEventListener('click', () => console.log('body'));
button.addEventListener('click', () => console.log('button'));
```
**Answer**: `button`, `body`. Default bubbling order.

**Q12: Implement event delegation for dynamic list:**
```js
ul.addEventListener('click', e => {
  if (e.target.tagName === 'LI') {
    console.log('Clicked:', e.target.textContent);
  }
});
// Works even for dynamically added li elements!
```

**Q13: Output?**
```js
child.addEventListener('click', () => console.log('child'), true);
parent.addEventListener('click', () => console.log('parent'), true);
```
**Answer**: `parent`, `child`. Capturing goes top-down.

**Q14: Make only button click work, not parent:**
```js
button.addEventListener('click', e => {
  e.stopPropagation();
  console.log('Only button');
});
```

**Q15: Difference between `target` and `currentTarget`?**
```js
parent.addEventListener('click', e => {
  console.log(e.target);        // Element clicked (maybe child)
  console.log(e.currentTarget); // Element with listener (parent)
});
```

**Q16: Build Todo with event delegation:**
```js
const list = document.getElementById('todo-list');
list.addEventListener('click', e => {
  if (e.target.classList.contains('delete-btn')) {
    e.target.closest('li').remove();
  }
  if (e.target.classList.contains('toggle')) {
    e.target.closest('li').classList.toggle('done');
  }
});
```

**Q17: Why doesn't this work?**
```js
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener('click', () => console.log(i));
}
```
**Answer**: Always logs final value (closure issue). Use `let` or event delegation.

**Q18: Custom event creation:**
```js
const customEvent = new CustomEvent('myEvent', { 
  detail: { message: 'Hello' },
  bubbles: true 
});
element.dispatchEvent(customEvent);

element.addEventListener('myEvent', e => {
  console.log(e.detail.message); // "Hello"
});
```

**Q19: Debounce scroll event:**
```js
window.addEventListener('scroll', debounce(() => {
  console.log('Scrolled!');
}, 100));
```

**Q20: Event delegation with closest():**
```js
document.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (card) handleCardClick(card);
});
```

---

## 💻 Practical Challenges

### Challenge 1: Modal with Event Delegation
```html
<div class="modal-overlay">
  <div class="modal">
    <button class="close-btn">X</button>
    <p>Modal content</p>
  </div>
</div>
```
```js
document.addEventListener('click', e => {
  // Close when clicking overlay (not modal itself)
  if (e.target.classList.contains('modal-overlay')) {
    e.target.style.display = 'none';
  }
  // Close when clicking X button
  if (e.target.classList.contains('close-btn')) {
    e.target.closest('.modal-overlay').style.display = 'none';
  }
});
```

### Challenge 2: Infinite Scroll
```js
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    loadMoreItems();
  }
});
```

### Challenge 3: Form Validation
```js
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  if (!data.get('email').includes('@')) {
    showError('Invalid email');
    return;
  }
  submitForm(data);
});
```

---

## ⚠️ Common Mistakes

| Mistake | Reality |
|---------|---------|
| Adding listeners to each element | Use event delegation |
| Forgetting to parse localStorage | Always JSON.parse |
| Using `target` when meaning `currentTarget` | Know the difference |
| Not handling dynamic elements | Event delegation handles them |

---

## 🔗 What's Next
**Day 11**: ES6+ Modern JavaScript Features
