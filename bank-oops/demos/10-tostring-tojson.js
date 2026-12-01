import { SavingsAccount } from "../src/SavingsAccount.js";
import { buildBankFromSeed } from "../src/buildBank.js";

const s = new SavingsAccount("ACC1001", "C1", 5000, 1000);
s.deposit(200);

console.log(`${s}`);
console.log(String(s));
console.log(String(s.transactions[0]));
console.log(Object.keys(JSON.parse(JSON.stringify(s))));

// Without toJSON, private fields silently vanish
class Plain {
  #secret = 42;
  x = 1;
}
console.log(JSON.stringify(new Plain()));

// Circular references
const customer = { name: "customer" };
const account = { name: "account", owner: customer };
customer.accounts = [account];
try {
  JSON.stringify(customer);
} catch (e) {
  console.log(e.constructor.name);
}

// Our fix: Customer serializes account ids only
const bank = buildBankFromSeed();
console.log(JSON.stringify(bank.findCustomer("C1")));
