// collections.js - run with: node collections.js

const products = [
  {
    id: 1,
    name: "Keyboard",
    category: "electronics",
    price: 49,
    tags: ["usb", "office"],
    stock: 10,
  },
  {
    id: 2,
    name: "Mouse",
    category: "electronics",
    price: 25,
    tags: ["usb", "office"],
    stock: 0,
  },
  {
    id: 3,
    name: "Monitor",
    category: "electronics",
    price: 220,
    tags: ["display"],
    stock: 4,
  },
  {
    id: 4,
    name: "Headphones",
    category: "electronics",
    price: 80,
    tags: ["audio", "wireless"],
    stock: 15,
  },
  {
    id: 5,
    name: "Webcam",
    category: "electronics",
    price: 60,
    tags: ["usb", "video"],
    stock: 0,
  },
  {
    id: 6,
    name: "Notebook",
    category: "stationery",
    price: 5,
    tags: ["office", "paper"],
    stock: 100,
  },
  {
    id: 7,
    name: "Pen",
    category: "stationery",
    price: 2,
    tags: ["office", "writing"],
    stock: 200,
  },
  {
    id: 8,
    name: "Stapler",
    category: "stationery",
    price: 8,
    tags: ["office"],
    stock: 30,
  },
  {
    id: 9,
    name: "Highlighter",
    category: "stationery",
    price: 4,
    tags: ["office", "writing"],
    stock: 75,
  },
  {
    id: 10,
    name: "T-Shirt",
    category: "clothing",
    price: 15,
    tags: ["cotton", "casual"],
    stock: 50,
  },
  {
    id: 11,
    name: "T-Shirt",
    category: "clothing",
    price: 18,
    tags: ["cotton", "casual"],
    stock: 20,
  },
  {
    id: 12,
    name: "Jeans",
    category: "clothing",
    price: 40,
    tags: ["denim", "casual"],
    stock: 12,
  },
  {
    id: 13,
    name: "Jacket",
    category: "clothing",
    price: 90,
    tags: ["winter", "outdoor"],
    stock: 0,
  },
  {
    id: 14,
    name: "Sneakers",
    category: "sports",
    price: 70,
    tags: ["running", "casual"],
    stock: 25,
  },
  {
    id: 15,
    name: "Yoga Mat",
    category: "sports",
    price: 20,
    tags: ["fitness", "indoor"],
    stock: 40,
  },
  {
    id: 16,
    name: "Dumbbell Set",
    category: "sports",
    price: 55,
    tags: ["fitness", "strength"],
    stock: 8,
  },
  {
    id: 17,
    name: "Water Bottle",
    category: "sports",
    price: 12,
    tags: ["outdoor", "steel"],
    stock: 60,
  },
  {
    id: 18,
    name: "Helmet",
    category: "sports",
    price: 45,
    tags: ["outdoor", "safety"],
    stock: 0,
  },
  {
    id: 19,
    name: "Desk Lamp",
    category: "home",
    price: 30,
    tags: ["office", "lighting"],
    stock: 22,
  },
  {
    id: 20,
    name: "Coffee Mug",
    category: "home",
    price: 10,
    tags: ["kitchen", "ceramic"],
    stock: 80,
  },
  {
    id: 21,
    name: "Cushion",
    category: "home",
    price: 14,
    tags: ["decor", "cotton"],
    stock: 35,
  },
  {
    id: 22,
    name: "Bedsheet",
    category: "home",
    price: 35,
    tags: ["cotton", "bedroom"],
    stock: 18,
  },
  {
    id: 23,
    name: "Power Bank",
    category: "electronics",
    price: 28,
    tags: ["usb", "portable"],
    stock: 45,
  },
  {
    id: 24,
    name: "Backpack",
    category: "sports",
    price: 38,
    tags: ["outdoor", "travel"],
    stock: 14,
  },
  // same content as id 7, but a different object
  {
    id: 7,
    name: "Pen",
    category: "stationery",
    price: 2,
    tags: ["office", "writing"],
    stock: 200,
  },
];

const orders = [
  {
    orderId: "O1",
    items: [
      { productId: 1, qty: 1 },
      { productId: 6, qty: 3 },
    ],
  },
  {
    orderId: "O2",
    items: [
      { productId: 6, qty: 2 },
      { productId: 7, qty: 5 },
    ],
  },
  {
    orderId: "O3",
    items: [
      { productId: 10, qty: 2 },
      { productId: 6, qty: 1 },
    ],
  },
  {
    orderId: "O4",
    items: [
      { productId: 4, qty: 1 },
      { productId: 7, qty: 2 },
    ],
  },
  {
    orderId: "O5",
    items: [
      { productId: 1, qty: 1 },
      { productId: 23, qty: 1 },
    ],
  },
];

const coupons = [
  "SAVE10",
  "WELCOME",
  "SAVE10",
  "FREESHIP",
  "WELCOME",
  "SAVE10",
];

// 1. Set basics

const categories = new Set();
for (const product of products) {
  categories.add(product.category);
}
console.log(categories); // electronics, stationery, clothing, sports, home

const allTags = new Set();
for (const product of products) {
  for (const tag of product.tags) {
    allTags.add(tag);
  }
}
console.log(allTags.size); // 26

const uniqueCoupons = new Set(coupons);
console.log([...uniqueCoupons]); // SAVE10, WELCOME, FREESHIP

// Set compares objects by reference, so both Pens stay
console.log(products.length, new Set(products).size); // 25 25

// find the repeated coupons
const seen = new Set();
const repeated = new Set();
for (const coupon of coupons) {
  if (seen.has(coupon)) {
    repeated.add(coupon);
  }
  seen.add(coupon);
}
console.log([...repeated]); // SAVE10, WELCOME

console.log(new Set([NaN, NaN]).size); // 1
console.log(new Set([0, -0]).size); // 1
console.log(new Set([{}, {}]).size); // 2

// 2. Set operations: tags of clothing vs tags of sports

const clothingTags = new Set();
const sportsTags = new Set();
for (const product of products) {
  if (product.category === "clothing") {
    for (const tag of product.tags) clothingTags.add(tag);
  }
  if (product.category === "sports") {
    for (const tag of product.tags) sportsTags.add(tag);
  }
}

const union = new Set([...clothingTags, ...sportsTags]);
console.log(union.size); // 12

const common = new Set();
for (const tag of clothingTags) {
  if (sportsTags.has(tag)) common.add(tag);
}
console.log([...common]); // casual, outdoor

const onlyClothing = new Set();
for (const tag of clothingTags) {
  if (!sportsTags.has(tag)) onlyClothing.add(tag);
}
console.log([...onlyClothing]); // cotton, denim, winter

// 3. Map basics

// id -> product (the second Pen overwrites the first)
const productsById = new Map();
for (const product of products) {
  productsById.set(product.id, product);
}
console.log(productsById.size); // 24
console.log(productsById.get(2).name); // Mouse
console.log(productsById.has(99)); // false
console.log(productsById.get(7) === products[24]); // true

// keep the first one instead
const firstById = new Map();
for (const product of products) {
  if (!firstById.has(product.id)) {
    firstById.set(product.id, product);
  }
}
console.log(firstById.get(7) === products[6]); // true

// Map vs Object
const map = new Map();
map.set(1, "number");
map.set("1", "string");
console.log(map.size); // 2

const obj = {};
obj[1] = "number";
obj["1"] = "string";
console.log(Object.keys(obj).length); // 1

const keyObj = { id: 1 };
const objMap = new Map([[keyObj, "meta"]]);
console.log(objMap.get(keyObj)); // meta
console.log(objMap.get({ id: 1 })); // undefined

console.log(Object.keys({ b: 1, a: 2, 2: "x", 1: "y" })); // 1, 2, b, a
console.log([
  ...new Map([
    ["b", 1],
    ["a", 2],
    [2, "x"],
    [1, "y"],
  ]).keys(),
]); // b, a, 2, 1

console.log(
  Object.fromEntries(
    new Map([
      ["a", 1],
      ["b", 2],
    ]),
  ),
); // { a: 1, b: 2 }
console.log(new Map(Object.entries({ x: 1, y: 2 }))); // Map { x => 1, y => 2 }

// 4. Map patterns

// count per category
const countByCategory = new Map();
for (const product of products) {
  const count = countByCategory.get(product.category) || 0;
  countByCategory.set(product.category, count + 1);
}
console.log(countByCategory); // electronics 6, stationery 5, clothing 4, sports 6, home 4

// in stock per category
const inStockByCategory = new Map();
for (const product of products) {
  if (product.stock > 0) {
    const count = inStockByCategory.get(product.category) || 0;
    inStockByCategory.set(product.category, count + 1);
  }
}
console.log(inStockByCategory); // electronics 4, stationery 5, clothing 3, sports 5, home 4

// group by category
const groups = new Map();
for (const product of products) {
  if (!groups.has(product.category)) {
    groups.set(product.category, []);
  }
  groups.get(product.category).push(product.name);
}
console.log(groups.get("home")); // Desk Lamp, Coffee Mug, Cushion, Bedsheet

// units sold per product from orders
const unitsSold = new Map();
for (const order of orders) {
  for (const item of order.items) {
    const sold = unitsSold.get(item.productId) || 0;
    unitsSold.set(item.productId, sold + item.qty);
  }
}
console.log(unitsSold); // 1 -> 2, 6 -> 6, 7 -> 7, 10 -> 2, 4 -> 1, 23 -> 1

let bestId = null;
let bestQty = 0;
for (const [productId, qty] of unitsSold) {
  if (qty > bestQty) {
    bestId = productId;
    bestQty = qty;
  }
}
console.log(productsById.get(bestId).name, bestQty); // Pen 7

// 5. Map keeps insertion order (this is what LRU uses)

const order = new Map([
  ["a", 1],
  ["b", 2],
  ["c", 3],
]);

order.set("a", 10); // updating keeps the position
console.log([...order.keys()]); // a, b, c

const value = order.get("a");
order.delete("a");
order.set("a", value); // delete + set moves it to the end
console.log([...order.keys()]); // b, c, a

console.log(order.keys().next().value); // b (oldest)

// 6. WeakSet and WeakMap

// WeakSet: remember which products were viewed, without keeping them alive
const viewed = new WeakSet();
viewed.add(products[0]);
console.log(viewed.has(products[0])); // true
console.log(viewed.has(products[1])); // false

try {
  viewed.add("Keyboard");
} catch (error) {
  console.log(error.name); // TypeError, only objects allowed
}

// WeakMap: cache a value per product object. A plain Map would keep
// every product in memory forever, a WeakMap lets them be cleaned up.
const taxCache = new WeakMap();
let calculations = 0;

function priceWithTax(product) {
  if (taxCache.has(product)) {
    return taxCache.get(product);
  }
  calculations++;
  const price = Math.round(product.price * 1.18 * 100) / 100;
  taxCache.set(product, price);
  return price;
}

console.log(priceWithTax(products[0])); // 57.82
console.log(priceWithTax(products[0])); // 57.82 (from cache)
console.log(priceWithTax(products[2])); // 259.6
console.log(calculations); // 2

console.log(taxCache.size); // undefined, weak collections can't be inspected

// 7. LRU cache: Map + insertion order

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value); // now the most recent
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    this.cache.set(key, value);
  }
}

const lru = new LRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
console.log(lru.get(1)); // 1
lru.put(3, 3); // evicts 2
console.log(lru.get(2)); // -1
lru.put(4, 4); // evicts 1
console.log(lru.get(1)); // -1
console.log(lru.get(3)); // 3
console.log(lru.get(4)); // 4

// updating an existing key makes it recent again
const lru2 = new LRUCache(2);
lru2.put(1, "a");
lru2.put(2, "b");
lru2.put(1, "A");
lru2.put(3, "c"); // evicts 2, not 1
console.log(lru2.get(2), lru2.get(1)); // -1 A

// caching product lookups
const productCache = new LRUCache(3);
let hits = 0;
let misses = 0;

function getProduct(id) {
  const cached = productCache.get(id);
  if (cached !== -1) {
    hits++;
    return cached;
  }
  misses++;
  const product = productsById.get(id);
  productCache.put(id, product);
  return product;
}

for (const id of [1, 2, 3, 1, 4, 2, 1]) {
  getProduct(id);
}
console.log(hits, misses); // 2 5
console.log([...productCache.cache.keys()]); // 4, 2, 1

// Predict the output first, answers at the bottom

console.log("Q1", new Set([1, "1", 1.0, NaN, NaN]).size);
console.log("Q2", new Set([{ a: 1 }, { a: 1 }]).size);

const q3 = {};
q3[{}] = 1;
q3[{}] = 2;
console.log("Q3", Object.keys(q3));

const q4 = new Map();
q4.set(NaN, "x");
console.log("Q4", q4.get(NaN));

console.log("Q5", [
  ...new Map([
    [1, "a"],
    [1, "b"],
  ]),
]);

const q6 = new Map([
  ["a", 1],
  ["b", 2],
]);
q6.set("a", 9);
console.log("Q6", [...q6.keys()]);

console.log("Q7", new Set("hello").size);

// Answers
// Q1: 3 (1, "1", NaN)
// Q2: 2 (different references)
// Q3: [ '[object Object]' ] (both keys turn into the same string)
// Q4: x (Map treats NaN as equal to NaN)
// Q5: [ [ 1, 'b' ] ] (same key, last value wins)
// Q6: [ 'a', 'b' ] (updating keeps the position)
// Q7: 4 (h, e, l, o)
