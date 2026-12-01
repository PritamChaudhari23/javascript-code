import { accounts } from "../data/seed.js";
import { Account } from "../src/Account.js";
import { SavingsAccount } from "../src/SavingsAccount.js";
import { CurrentAccount } from "../src/CurrentAccount.js";

const build = (a) =>
  a.type === "savings"
    ? new SavingsAccount(a.id, a.customerId, a.balance, a.minBalance)
    : new CurrentAccount(a.id, a.customerId, a.balance, a.overdraftLimit);

const [savings, current] = accounts.map(build); // ACC1001, ACC1002

// 1. Inherited method works on the subclass
console.log(savings.getSummary());

// 2. Subclass-only method
savings.addInterest(4);
console.log(savings.balance);

// 3. instanceof walks the prototype chain
console.log(
  savings instanceof SavingsAccount,
  savings instanceof Account,
  savings instanceof CurrentAccount,
);

// 4. The chain, made visible
console.log(
  Object.getPrototypeOf(SavingsAccount.prototype) === Account.prototype,
);
console.log(Object.getPrototypeOf(SavingsAccount) === Account); // statics inherit too

let proto = Object.getPrototypeOf(savings);
while (proto) {
  console.log(proto.constructor.name);
  proto = Object.getPrototypeOf(proto);
}

// 5. Own vs inherited
console.log(
  Object.hasOwn(savings, "minBalance"),
  Object.hasOwn(savings, "getSummary"),
  Object.hasOwn(savings, "addInterest"),
);

// 6. super() must come before `this`
class Broken extends Account {
  constructor(id, customerId, balance) {
    this.flag = true;
    super(id, customerId, balance);
  }
}
try {
  new Broken("X", "C1", 0);
} catch (e) {
  console.log(e.message);
}

// 7. CurrentAccount
console.log(current.getSummary());
console.log(current.overdraftLimit);
