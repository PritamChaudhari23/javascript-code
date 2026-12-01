import { Account } from "../src/Account.js";
import { SavingsAccount } from "../src/SavingsAccount.js";
import { CurrentAccount } from "../src/CurrentAccount.js";

// 1. Abstract class can't be instantiated
try {
  new Account("X", "C1", 0);
} catch (e) {
  console.log(e.message);
}

// 2. A subclass that forgets the abstract method
class StudentAccount extends Account {}
try {
  new StudentAccount("S1", "C9", 100).withdraw(10);
} catch (e) {
  console.log(e.message);
}

// 3. withdraw is inherited now, only the rule is overridden
const savings = new SavingsAccount("ACC1001", "C1", 5000, 1000);
savings.withdraw(600);
console.log(savings.balance);
console.log(Object.hasOwn(SavingsAccount.prototype, "withdraw"));
console.log(Object.hasOwn(SavingsAccount.prototype, "validateWithdrawal"));

// 4. Same business rules as before
const current = new CurrentAccount("ACC1003", "C2", 200, 500);
try {
  current.withdraw(800);
} catch (e) {
  console.log(e.message);
}
