import { Account } from "../src/Account.js";
import { buildBankFromSeed } from "../src/buildBank.js";
import { InsufficientFundsError } from "../src/errors.js";

const bank = buildBankFromSeed();

// 1. Has-a: Bank has customers and accounts, Customer has accounts, Account has transactions
const alice = bank.findCustomer("C1");
console.log(alice.accounts.length, alice.getTotalBalance());

bank.transfer("ACC1001", "ACC1003", 1500);
console.log(bank.findAccount("ACC1001").getStatement());
console.log(bank.findAccount("ACC1003").getStatement());
console.log(alice.getTotalBalance());

// 2. Behavior as pluggable rules instead of a new subclass per combination
const minBalance = (min) => (acc, amount) => {
  if (acc.balance - amount < min)
    throw new InsufficientFundsError("Below custom minimum", acc.id);
};
const maxPerTxn = (limit) => (acc, amount) => {
  if (amount > limit)
    throw new InsufficientFundsError(
      `Over per-transaction limit ${limit}`,
      acc.id,
    );
};

class RuleAccount extends Account {
  #rules;
  constructor(id, customerId, balance, rules) {
    super(id, customerId, balance);
    this.#rules = rules;
  }
  validateWithdrawal(amount) {
    this.#rules.forEach((rule) => rule(this, amount));
  }
}

const student = new RuleAccount("ACC2001", "C5", 300, [
  minBalance(50),
  maxPerTxn(100),
]);
const attempt = (amt) => {
  try {
    student.withdraw(amt);
    console.log("ok", student.balance);
  } catch (e) {
    console.log(e.message);
  }
};
attempt(80);
attempt(150);
attempt(100);
attempt(100);
