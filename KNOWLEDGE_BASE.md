# Knowledge Base Documentation

This document contains the complete knowledge base for both chatbot modes.

## 📦 Customer Support Bot Knowledge Base

### Store Information

**Business Name**: TechStore
**Description**: Fictional online electronics retailer

**Store Hours**:
- Monday - Friday: 9:00 AM - 6:00 PM EST
- Saturday: 10:00 AM - 4:00 PM EST
- Sunday: Closed

**Contact Information**:
- Email: support@techstore.com
- Phone: 1-800-TECH-HELP (1-800-832-4435)
- Website: www.techstore.com

### Return Policy

**Standard Returns**:
- Return window: 30 days from purchase date
- Requirements:
  - Original receipt required
  - Items must be unopened and unused
  - Original packaging required
  - All accessories included

**Exceptions**:
- Opened software cannot be returned
- Custom-built computers have 14-day window
- Gift cards are non-refundable

**Return Process**:
1. Email support@techstore.com with order number
2. Receive return authorization number
3. Pack item securely with all materials
4. Ship to provided address
5. Refund processed within 5-7 business days

### Shipping Information

**Free Shipping**:
- Orders over $50
- Standard shipping method
- Continental US only

**Shipping Methods**:
- Standard: 5-7 business days
- Express: 2-3 business days (+$15)
- Overnight: 1 business day (+$30)
- International: 10-14 business days (varies by country)

**Tracking**:
- Tracking number sent via email
- Available in customer account
- Real-time updates

### Payment Methods

**Accepted Cards**:
- Visa
- Mastercard
- American Express
- Discover

**Digital Payments**:
- PayPal
- Apple Pay
- Google Pay
- Venmo

**Other Options**:
- TechStore gift cards
- Buy now, pay later (Affirm, Klarna)
- Wire transfer for bulk orders

**Security**:
- SSL encrypted checkout
- PCI DSS compliant
- 3D Secure authentication

### Warranty Information

**Standard Warranty**:
- 1-year manufacturer warranty
- Covers defects in materials and workmanship
- Free repair or replacement

**Extended Warranty** (Optional):
- 2-year extended: +$49
- 3-year extended: +$79
- Covers accidental damage
- 24/7 tech support included

**Warranty Claims**:
1. Contact support with proof of purchase
2. Describe issue in detail
3. Receive RMA number
4. Ship to repair center
5. Repair/replacement within 10 business days

### Product Categories

**Available Products**:
- Laptops (Windows, Mac)
- Desktop computers
- Tablets (iPad, Android)
- Smartphones (iPhone, Android)
- Headphones & earbuds
- Smart home devices
- Gaming consoles & accessories
- Cameras & photography equipment
- Monitors & displays
- Computer accessories

**Price Match Policy**:
- Match competitor prices
- Within 14 days of purchase
- Must be identical product
- Competitor must be authorized retailer
- Excludes marketplace sellers

### Order Information

**Order Tracking**:
- Available 24 hours after shipment
- Check via website or mobile app
- Email notifications at each stage

**Order Modifications**:
- Can modify within 1 hour of placing
- Contact support immediately
- Address changes possible before shipment

**Cancellations**:
- Free cancellation before shipment
- Partial refund if shipped
- Full refund if returned unopened

### Customer Service

**Support Hours**:
- Phone: Mon-Fri 9am-6pm EST
- Email: 24/7 (response within 24 hours)
- Live chat: Mon-Sat 9am-9pm EST

**Response Times**:
- Live chat: Immediate
- Phone: Average 2-minute wait
- Email: Within 24 hours
- Social media: Within 4 hours

---

## 📚 Study Buddy Bot Knowledge Base

### JavaScript Fundamentals

#### Variables

**var**:
- Function-scoped or globally-scoped
- Can be redeclared
- Hoisted to top of scope
- Legacy, not recommended

**let**:
- Block-scoped
- Cannot be redeclared in same scope
- Not hoisted (temporal dead zone)
- Recommended for variables that change

**const**:
- Block-scoped
- Cannot be reassigned
- Must be initialized
- Recommended default choice
- Objects/arrays can still be modified

**Example**:
```javascript
let count = 0;
const MAX_COUNT = 100;
var oldStyle = "avoid using var";
```

#### Data Types

**Primitive Types**:
- **String**: Text data (`"hello"`, `'world'`, `` `template` ``)
- **Number**: Integers and floats (`42`, `3.14`)
- **Boolean**: `true` or `false`
- **null**: Intentional absence of value
- **undefined**: Variable declared but not assigned
- **Symbol**: Unique identifier (ES6)
- **BigInt**: Very large integers (ES2020)

**Reference Types**:
- **Object**: `{ key: "value" }`
- **Array**: `[1, 2, 3]`
- **Function**: `function() {}`

**Type Checking**:
```javascript
typeof "hello"        // "string"
typeof 42            // "number"
typeof true          // "boolean"
typeof undefined     // "undefined"
typeof null          // "object" (quirk!)
Array.isArray([])    // true
```

#### Operators

**Arithmetic**:
- `+` Addition
- `-` Subtraction
- `*` Multiplication
- `/` Division
- `%` Modulo (remainder)
- `**` Exponentiation

**Comparison**:
- `==` Loose equality (type coercion)
- `===` Strict equality (no coercion)
- `!=` Loose inequality
- `!==` Strict inequality
- `>`, `<`, `>=`, `<=`

**Key Difference (== vs ===)**:
```javascript
5 == "5"    // true (coerces "5" to number)
5 === "5"   // false (different types)
0 == false  // true (coercion)
0 === false // false (different types)

// Always prefer === and !==
```

**Logical**:
- `&&` AND
- `||` OR
- `!` NOT

### Control Flow

#### Conditionals

**if/else**:
```javascript
if (condition) {
  // code
} else if (otherCondition) {
  // code
} else {
  // code
}
```

**Ternary Operator**:
```javascript
const result = condition ? valueIfTrue : valueIfFalse;
```

**switch**:
```javascript
switch (value) {
  case 1:
    // code
    break;
  case 2:
    // code
    break;
  default:
    // code
}
```

#### Loops

**for loop**:
```javascript
for (let i = 0; i < 10; i++) {
  console.log(i);
}
```

**while loop**:
```javascript
while (condition) {
  // code
}
```

**do-while loop**:
```javascript
do {
  // code
} while (condition);
```

**for...of** (arrays):
```javascript
for (const item of array) {
  console.log(item);
}
```

**for...in** (objects):
```javascript
for (const key in object) {
  console.log(key, object[key]);
}
```

**forEach**:
```javascript
array.forEach((item, index) => {
  console.log(item, index);
});
```

### Functions

**Function Declaration**:
```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

**Function Expression**:
```javascript
const greet = function(name) {
  return `Hello, ${name}!`;
};
```

**Arrow Function**:
```javascript
const greet = (name) => `Hello, ${name}!`;

// Multiple lines
const greet = (name) => {
  return `Hello, ${name}!`;
};
```

**Key Differences**:
- Arrow functions don't have their own `this`
- Can't be used as constructors
- More concise syntax

### Arrays

**Common Methods**:

**map** - Transform each element:
```javascript
const doubled = [1, 2, 3].map(x => x * 2);
// [2, 4, 6]
```

**filter** - Keep elements matching condition:
```javascript
const evens = [1, 2, 3, 4].filter(x => x % 2 === 0);
// [2, 4]
```

**reduce** - Combine elements into single value:
```javascript
const sum = [1, 2, 3, 4].reduce((acc, x) => acc + x, 0);
// 10
```

**find** - First element matching condition:
```javascript
const found = [1, 2, 3].find(x => x > 1);
// 2
```

**some** - Check if any match:
```javascript
const hasEven = [1, 2, 3].some(x => x % 2 === 0);
// true
```

**every** - Check if all match:
```javascript
const allEven = [2, 4, 6].every(x => x % 2 === 0);
// true
```

### DOM Manipulation

**Selecting Elements**:
```javascript
document.getElementById('myId')
document.querySelector('.myClass')
document.querySelectorAll('div')
```

**Modifying Content**:
```javascript
element.textContent = 'New text';
element.innerHTML = '<strong>HTML</strong>';
element.setAttribute('class', 'active');
```

**Creating Elements**:
```javascript
const div = document.createElement('div');
div.textContent = 'Hello';
parent.appendChild(div);
```

**Event Listeners**:
```javascript
button.addEventListener('click', (event) => {
  console.log('Clicked!');
});
```

### APIs and Fetch

**What is an API?**:
An API (Application Programming Interface) is a way for programs to communicate. Web APIs let you request data from servers.

**fetch() basics**:
```javascript
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

**async/await syntax**:
```javascript
async function getData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

**POST request**:
```javascript
fetch('https://api.example.com/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ key: 'value' })
});
```

### Promises

**What are Promises?**:
Objects representing eventual completion or failure of an async operation.

**States**:
- Pending: Initial state
- Fulfilled: Operation succeeded
- Rejected: Operation failed

**Example**:
```javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('Success!');
  }, 1000);
});

promise.then(result => console.log(result));
```

### Debugging

**console methods**:
```javascript
console.log('Regular message');
console.error('Error message');
console.warn('Warning');
console.table([{a: 1, b: 2}]);
console.time('timer');
// ... code ...
console.timeEnd('timer');
```

**debugger statement**:
```javascript
function buggyFunction() {
  debugger; // Browser pauses here
  // ... rest of code
}
```

**Common Errors**:
- **ReferenceError**: Variable not defined
- **TypeError**: Wrong type used
- **SyntaxError**: Code syntax wrong
- **RangeError**: Number out of range

### Best Practices

1. **Use const by default**, let when reassignment needed
2. **Use === instead of ==** for comparisons
3. **Use arrow functions** for callbacks
4. **Use template literals** for strings with variables
5. **Use async/await** instead of promise chains
6. **Handle errors** with try/catch
7. **Use descriptive variable names**
8. **Comment complex logic**
9. **Keep functions small and focused**
10. **Use modern array methods** (map, filter, reduce)

---

## 🔄 Updating the Knowledge Base

When updating this knowledge base:

1. Edit the appropriate section
2. Update the system prompts in `server.js`
3. Test with relevant questions
4. Update TESTING.md with new test cases
5. Document changes in README.md changelog

**Last Updated**: February 16, 2024
**Version**: 1.0.0
