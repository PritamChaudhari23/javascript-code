import { Account } from "./Account.js";
import { InsufficientFundsError } from "./errors.js";

export class SavingsAccount extends Account {
  constructor(id, customerId, balance, minBalance) {
    super(id, customerId, balance);
    this.minBalance = minBalance;
  }

  static fromRecord(r) {
    return new SavingsAccount(r.id, r.customerId, r.balance, r.minBalance);
  }

  addInterest(ratePercent) {
    this.deposit((this.balance * ratePercent) / 100); // balance is read-only now
  }

  validateWithdrawal(amount) {
    if (this.balance - amount < this.minBalance) {
      throw new InsufficientFundsError("Below minimum balance", this.id);
    }
  }

  getSummary() {
    return `${super.getSummary()} (min ${this.minBalance})`;
  }
}
