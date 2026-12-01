export class Transaction {
  static #counter = 3; // seed already has T1 to T3

  static generateId() {
    return `T${++Transaction.#counter}`;
  }

  constructor(
    id,
    accountId,
    type,
    amount,
    date = new Date().toISOString().slice(0, 10),
  ) {
    this.id = id;
    this.accountId = accountId;
    this.type = type;
    this.amount = amount;
    this.date = date;
    Object.freeze(this); // a transaction record never changes
  }

  describe() {
    return `${this.id}: ${this.type} ${this.amount}`;
  }

  toString() {
    return this.describe();
  }
}
