import { Account } from "../src/Account.js";
import { SavingsAccount } from "../src/SavingsAccount.js";
import { accounts } from "../data/seed.js";
import { accountFromRecord } from "../src/AccountFactory.js";
import { buildBankFromSeed } from "../src/buildBank.js";

console.log(Account.generateId());
console.log(Account.generateId());

const s = new SavingsAccount("ACC1001", "C1", 5000, 1000);
console.log(typeof s.generateId, typeof SavingsAccount.generateId); // instance can't see statics, subclass can
console.log(SavingsAccount.generateId()); // inherited, shared counter

console.log(
  accounts
    .map(accountFromRecord)
    .map((a) => a.constructor.name)
    .join(", "),
);
console.log(SavingsAccount.fromRecord(accounts[0]).getSummary());
console.log(Account.counter); // the #counter is not reachable

const bank = buildBankFromSeed();
const opened = bank.openAccount({
  type: "savings",
  customerId: "C4",
  balance: 3000,
  minBalance: 500,
});
console.log(opened.id, bank.findCustomer("C4").accounts.length);
