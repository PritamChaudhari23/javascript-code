import { Account } from "../src/Account.js";
import { SavingsAccount } from "../src/SavingsAccount.js";
import { CurrentAccount } from "../src/CurrentAccount.js";

const savings = new SavingsAccount("ACC1001", "C1", 5000, 1000);
const current = new CurrentAccount("ACC1002", "C1", 800, 500);

// 1. Read-only getter
console.log(savings.balance);
try {
  savings.balance = 999;
} catch (e) {
  console.log(e.constructor.name);
}
console.log(savings.balance);

// 2. Private members are invisible from outside
console.log(Object.keys(savings));
console.log(typeof savings.validateAmount);
console.log(Account.isAccount(savings), Account.isAccount({ balance: 1 }));

// 3. Guarded mutation
savings.deposit(500);
console.log(savings.balance);
try {
  savings.deposit(-5);
} catch (e) {
  console.log(`${e.name}: ${e.message}`);
}

// 4. Setter with validation
console.log(current.overdraftLimit);
try {
  current.overdraftLimit = -1;
} catch (e) {
  console.log(`${e.name}: ${e.message}`);
}
current.overdraftLimit = 1000;
console.log(current.overdraftLimit);

// 5. History is recorded by the class itself
console.log(savings.getStatement());

// 6. The older alternatives: WeakMap and closure
const secrets = new WeakMap();
class WeakWallet {
  constructor(b) {
    secrets.set(this, b);
  }
  get balance() {
    return secrets.get(this);
  }
}
console.log(new WeakWallet(70).balance);

function createWallet(initial) {
  let balance = initial;
  return {
    deposit(a) {
      balance += a;
    },
    getBalance() {
      return balance;
    },
  };
}
const w = createWallet(10);
w.deposit(5);
console.log(w.getBalance(), w.balance);
