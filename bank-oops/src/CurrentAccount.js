import { Account } from "./Account.js";
import { InsufficientFundsError } from "./errors.js";

export class CurrentAccount extends Account {
  #overdraftLimit;

  constructor(id, customerId, balance, overdraftLimit) {
    super(id, customerId, balance);
    this.overdraftLimit = overdraftLimit; // goes through the validating setter
  }

  static fromRecord(r) {
    return new CurrentAccount(r.id, r.customerId, r.balance, r.overdraftLimit);
  }

  get overdraftLimit() {
    return this.#overdraftLimit;
  }

  set overdraftLimit(value) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError("Overdraft limit must be >= 0");
    }
    this.#overdraftLimit = value;
  }

  validateWithdrawal(amount) {
    if (this.balance - amount < -this.#overdraftLimit) {
      throw new InsufficientFundsError("Overdraft limit exceeded", this.id);
    }
  }
}
