// 6. Flatten a nested object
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
// 7. Deep clone a nested object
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
