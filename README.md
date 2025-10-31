# 🧩 HashMap Implementation (JavaScript)

A **HashMap** data structure implemented in **JavaScript (ES6)**.  
This project demonstrates how to create, access, and manipulate key-value pairs using a hash map, including collision handling and automatic resizing when the load factor is exceeded.

---

## 📚 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Installation & Setup](#️-installation--setup)
- [Usage Example](#-usage-example)
- [Testing](#-testing)
- [Concepts Covered](#-concepts-covered)
- [Technologies Used](#-technologies-used)
- [License](#-license)

---

## 🚀 Features

| Method            | Description                                                                      |
| ----------------- | -------------------------------------------------------------------------------- |
| `hash(key)`       | Generates a hash code from a string key.                                         |
| `set(key, value)` | Adds or updates a key-value pair. Automatically resizes if load factor exceeded. |
| `get(key)`        | Retrieves the value associated with the given key. Returns `null` if not found.  |
| `has(key)`        | Returns `true` if the key exists, otherwise `false`.                             |
| `remove(key)`     | Removes a key-value pair. Returns `true` if removed, otherwise `false`.          |
| `length()`        | Returns the total number of stored keys.                                         |
| `clear()`         | Removes all entries from the hash map.                                           |
| `keys()`          | Returns an array of all keys.                                                    |
| `values()`        | Returns an array of all values.                                                  |
| `entries()`       | Returns an array of `[key, value]` pairs.                                        |

---

## 🗂 Project Structure

```

hashmap/
├── HashMap.js # Contains the HashMap class
├── testHashMap.js # Script to test HashMap functionality
└── README.md # Project documentation

```

---

## ⚙️ Installation & Setup

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/hashmap.git
cd hashmap
```

2. **Ensure Node.js (v16+) is installed**

3. **Run the test script**

```bash
node testHashMap.js
```

---

## 💡 Usage Example

```js
import HashMap from "./HashMap.js";

const map = new HashMap();

// Add entries
map.set("apple", "red");
map.set("banana", "yellow");
map.set("carrot", "orange");

// Access values
console.log(map.get("apple")); // Output: red
console.log(map.has("banana")); // Output: true

// Overwrite existing key
map.set("apple", "green");
console.log(map.get("apple")); // Output: green

// Remove a key
map.remove("banana");
console.log(map.has("banana")); // Output: false
```

---

## 🧪 Testing

```js
import HashMap from "./HashMap.js";

const test = new HashMap();

// Populate hash map
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log("Length:", test.length());
console.log("Keys:", test.keys());
console.log("Values:", test.values());
console.log("Entries:", test.entries());

// Overwrite some entries
test.set("apple", "green");
test.set("dog", "white");

console.log("After overwriting:");
console.log("apple:", test.get("apple"));
console.log("dog:", test.get("dog"));

// Exceed load factor to trigger resize
test.set("moon", "silver");

console.log("After adding 'moon':");
console.log("Length:", test.length());
console.log("Capacity:", test.capacity);
console.log("Entries:", test.entries());

// Remove and check keys
console.log("Remove 'banana':", test.remove("banana"));
console.log("Has 'banana'?", test.has("banana"));
console.log("Has 'carrot'?", test.has("carrot"));

// Clear map
test.clear();
console.log("After clear - length:", test.length());
console.log("Entries:", test.entries());
```

---

## 🧠 Concepts Covered

- Hash functions for string keys
- Collision handling using **chaining**
- Load factor and automatic resizing
- Key-value storage and retrieval
- JavaScript class syntax and modular design

---

## 🧰 Technologies Used

- **JavaScript (ES6+)**
- **Node.js**

---

## 🪪 License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute the code with proper attribution.

---

## ✍️ Author

**Kazi Arman**
📧 [kaziarman@proton.me](mailto:kaziarman@proton.me)
🌐 [https://github.com/kaziarman23/odin-hash-map](https://github.com/kaziarman23/odin-hash-map)
