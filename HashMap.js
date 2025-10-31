class HashMap {
  constructor(loadFactor = 0.75, initialCapacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = initialCapacity;
    this.buckets = Array.from({ length: this.capacity }, () => []);
    this.sizeCount = 0;
  }

  // Hash function for string keys
  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  // Resize buckets if load factor exceeded
  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = Array.from({ length: this.capacity }, () => []);
    this.sizeCount = 0;

    for (let bucket of oldBuckets) {
      for (let [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }

  // Set key-value pair
  set(key, value) {
    if (typeof key !== "string") throw new Error("Keys must be strings.");

    const index = this.hash(key);
    const bucket = this.buckets[index];

    // Check if key exists
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value; // Update value
        return;
      }
    }

    // Insert new key-value
    bucket.push([key, value]);
    this.sizeCount++;

    // Check load factor
    if (this.sizeCount / this.capacity > this.loadFactor) {
      this.resize();
    }
  }

  // Get value by key
  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let [k, v] of bucket) {
      if (k === key) return v;
    }
    return null;
  }

  // Check if key exists
  has(key) {
    return this.get(key) !== null;
  }

  // Remove key-value pair
  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.sizeCount--;
        return true;
      }
    }
    return false;
  }

  // Return number of keys
  length() {
    return this.sizeCount;
  }

  // Clear all entries
  clear() {
    this.buckets = Array.from({ length: this.capacity }, () => []);
    this.sizeCount = 0;
  }

  // Return all keys
  keys() {
    const allKeys = [];
    for (let bucket of this.buckets) {
      for (let [k] of bucket) allKeys.push(k);
    }
    return allKeys;
  }

  // Return all values
  values() {
    const allValues = [];
    for (let bucket of this.buckets) {
      for (let [, v] of bucket) allValues.push(v);
    }
    return allValues;
  }

  // Return all entries
  entries() {
    const allEntries = [];
    for (let bucket of this.buckets) {
      for (let [k, v] of bucket) allEntries.push([k, v]);
    }
    return allEntries;
  }
}

export default HashMap;
