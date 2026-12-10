// Q19. Flatten a nested object
const userProfile = {
  id: 101,
  name: "Alex",
  isActive: true,
  contact: {
    email: "alex@example.com",
    phone: {
      countryCode: "+1",
      number: "5551234567",
    },
  },
  address: {
    street: "123 Main St",
    city: "New York",
    geo: {
      lat: 40.7128,
      lng: -74.006,
    },
  },
  roles: ["admin", "editor"],
  preferences: {
    theme: "dark",
    notifications: {
      email: true,
      sms: false,
    },
  },
};

function flattenObject(obj, parentKey = "", result = {}) {
  for (let key in obj) {
    const newKey = parentKey ? `${parentKey}.${key}` : key;

    if (typeof obj[key] === "object" && obj[key] !== null) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }

  return result;
}

// function flattenObject(obj, parentKey = "") {
//   return Object.keys(obj).reduce((acc, key) => {
//     const newKey = parentKey ? `${parentKey}.${key}` : key;
//     const value = obj[key];

//     if (typeof value === "object" && value !== null) {
//       Object.assign(acc, flattenObject(value, newKey));
//     } else {
//       acc[newKey] = value;
//     }

//     return acc;
//   }, {});
// }

const flattened = flattenObject(userProfile);
console.log(flattened);

// ---------------------------------------------------------------------------------------------------
// Q20. Deep clone a nested object
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  const cloned = {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }

  return cloned;
}

const clone = deepClone(userProfile);

// ---------------------------------------------------------------------------------------------------
// Q21. How to clone an object.
const shallowCloneUser = { ...userProfile };
console.log(shallowCloneUser);

shallowCloneUser.name = "Jane";
shallowCloneUser.address.city = "Los Angeles";
console.log(userProfile.address.city);
console.log(shallowCloneUser.address.city);

const product = {
  id: 101,
  name: "Laptop",
  specs: { processor: "Intel", ram: "16GB", storage: "512GB" },
  available: true,
};

const deepCloneProduct = JSON.parse(JSON.stringify(product));

console.log(deepCloneProduct);

deepCloneProduct.specs.ram = "32GB";
console.log(product.specs.ram);
console.log(deepCloneProduct.specs.ram);

// ---------------------------------------------------------------------------------------------------
// Q22. How to merge two objects.
const userSettings = {
  theme: "dark",
  notifications: true,
  emailVerified: true,
};

const mergedUser = { ...userProfile, ...userSettings };
console.log(mergedUser);

const mergedObj = Object.assign({}, userProfile, userSettings);
console.log(mergedObj);

// ---------------------------------------------------------------------------------------------------
// Q23. How would you check if a key exists in an object?
console.log("name" in userProfile);
console.log("address" in userProfile);

console.log(userProfile.hasOwnProperty("name"));
console.log(userProfile.hasOwnProperty("address"));

// ---------------------------------------------------------------------------------------------------
// Q24. Get all keys, values, and entries of an object
const keys = Object.keys(userProfile);
const values = Object.values(userProfile);
const entries = Object.entries(userProfile);
console.log(keys, values, entries);

// ---------------------------------------------------------------------------------------------------
// Q25. How would you iterate through all values of an object?
Object.values(userProfile).forEach((value) => {
  console.log(value);
});

// for-in
for (let key in userProfile) {
  if (userProfile.hasOwnProperty(key)) {
    console.log(userProfile[key]);
  }
}

// for-of
for (let value of Object.values(userProfile)) {
  console.log(value);
}

// ---------------------------------------------------------------------------------------------------
// Q26. How would you compare two objects for equality (including nested properties)?
function deepEqual(obj1, obj2) {
  if (obj1 === obj2) return true;
  if (
    typeof obj1 !== "object" ||
    typeof obj2 !== "object" ||
    obj1 === null ||
    obj2 === null
  ) {
    return false;
  }
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (let key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}

const obj1 = { a: { b: 2 }, c: 3 };
const obj2 = { a: { b: 2 }, c: 3 };

console.log(deepEqual(obj1, obj2)); // true

// recursive
// function deepEqual(obj1, obj2) {
//   if (obj1 === obj2) return true;
//   if (
//     typeof obj1 !== "object" ||
//     typeof obj2 !== "object" ||
//     obj1 === null ||
//     obj2 === null
//   )
//     return false;

//   const keys1 = Object.keys(obj1);
//   const keys2 = Object.keys(obj2);
//   if (keys1.length !== keys2.length) return false;

//   for (let key of keys1) {
//     if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) return false;
//   }

//   return true;
// }

console.log(deepEqual(obj1, obj2));

// ---------------------------------------------------------------------------------------------------
// Q27. How to merge two arrays of objects based on a common key.
const array1 = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
];

const array2 = [
  { id: 1, city: "New York" },
  { id: 2, city: "Los Angeles" },
];

// Merging based on comman key in both obj - id
const merged = array1.map((item1) => {
  const item2 = array2.find((item) => item.id === item1.id);
  return { ...item1, ...item2 };
});

console.log(merged);

// ---------------------------------------------------------------------------------------------------
// Q28. How would you find the property with the highest value in an object?
const obj = { a: 10, b: 50, c: 30 };
const maxKey = Object.keys(obj).reduce((a, b) => (obj[a] > obj[b] ? a : b));
console.log(maxKey);

// ---------------------------------------------------------------------------------------------------
