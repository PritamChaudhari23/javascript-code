import { accounts } from "../data/seed.js";
import { SavingsAccount } from "../src/SavingsAccount.js";
import { CurrentAccount } from "../src/CurrentAccount.js";
import { Bank } from "../src/Bank.js";

const build = (a) =>
  a.type === "savings"
    ? new SavingsAccount(a.id, a.customerId, a.balance, a.minBalance)
    : new CurrentAccount(a.id, a.customerId, a.balance, a.overdraftLimit);

// 1. One call, six accounts, three outcomes. No type checks anywhere.
for (const acc of accounts.map(build)) {
  try {
    acc.withdraw(600);
    console.log(`${acc.id} ${acc.constructor.name}: ${acc.balance}`);
  } catch (e) {
    console.log(`${acc.id} ${acc.constructor.name}: ${e.message}`);
  }
}

// 2. super.method() reuses the parent's version
console.log(build(accounts[0]).getSummary());

// 3. Bob's edge: overdraft allows 600 but not 800
try {
  build(accounts[2]).withdraw(800);
} catch (e) {
  console.log(e.message);
}

// 4. Bank doesn't know or care which type it holds
const bank = new Bank("DemoBank", accounts.map(build));
console.log(bank.transfer("ACC1001", "ACC1003", 1500));
try {
  bank.transfer("ACC1001", "ACC1003", 4000);
} catch (e) {
  console.log(e.message);
}
console.log(bank.findAccount("ACC1001").getSummary());
console.log(bank.findAccount("ACC1003").getSummary());
