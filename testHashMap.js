import HashMap from "./HashMap.js";

const test = new HashMap(); 

// Populate initial entries
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("Length:", test.length());
console.log("Keys:", test.keys());
console.log("Values:", test.values());
console.log("Entries:", test.entries());

// Overwrite some entries
test.set('apple', 'green');
test.set('dog', 'white');

console.log("After overwriting:");
console.log("apple:", test.get('apple'));
console.log("dog:", test.get('dog'));

// Exceed load factor to trigger resize
test.set('moon', 'silver');

console.log("After adding 'moon':");
console.log("Length:", test.length());
console.log("Capacity:", test.capacity);
console.log("Entries:", test.entries());

// Test remove, has, clear
console.log("Remove 'banana':", test.remove('banana'));
console.log("Has 'banana'?", test.has('banana'));
console.log("Has 'carrot'?", test.has('carrot'));

test.clear();
console.log("After clear - length:", test.length());
console.log("Entries:", test.entries());
