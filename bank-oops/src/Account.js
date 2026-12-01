import { Transaction } from "./Transaction.js";
import { InvalidAmountError } from "./errors.js";

export class Account {
  static #counter = 1006; // seed ends at ACC1006

  #balance;
  #transactions = [];

  constructor(id, customerId, balance) {
    if (new.target === Account) {
      throw new Error("Cannot instantiate abstract class Account");
    }
    this.id = id;
    this.customerId = customerId;
    this.#balance = balance;
  }

  // ---- static members ----
  static generateId() {
    return `ACC${++Account.#counter}`;
  }

  static isAccount(obj) {
    return typeof obj === "object" && obj !== null && #balance in obj; // brand check
  }

  // ---- read-only getters ----
  get balance() {
    return this.#balance;
  }

  get transactions() {
    return [...this.#transactions]; // copy, so callers can't mutate history
  }

  // ---- private methods ----
  #validateAmount(amount) {
    if (!Number.isFinite(amount) || amount <= 0) throw new InvalidAmountError();
  }

  #record(type, amount) {
    this.#transactions.push(
      new Transaction(Transaction.generateId(), this.id, type, amount),
    );
  }

  // ---- public API ----
  deposit(amount) {
    this.#validateAmount(amount);
    this.#balance += amount;
    this.#record("deposit", amount);
  }

  // Template method: fixed steps, subclasses supply the rule
  withdraw(amount) {
    this.#validateAmount(amount);
    this.validateWithdrawal(amount);
    this.#balance -= amount;
    this.#record("withdrawal", amount);
  }

  // Abstract
  validateWithdrawal(amount) {
    throw new Error(
      `${this.constructor.name} must implement validateWithdrawal()`,
    );
  }

  getSummary() {
    return `${this.id}: ${this.#balance}`;
  }

  getStatement() {
    return this.#transactions.map((t) => t.describe());
  }

  toString() {
    return `${this.constructor.name}(${this.id}, balance=${this.#balance})`;
  }

  toJSON() {
    return {
      id: this.id,
      customerId: this.customerId,
      type: this.constructor.name,
      balance: this.#balance,
      transactions: this.#transactions,
    };
  }
}
