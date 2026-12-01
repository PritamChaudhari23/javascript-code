import { Account } from "./Account.js";

export class Customer {
  #accounts = [];

  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  addAccount(account) {
    if (!Account.isAccount(account)) throw new TypeError("Not an account");
    if (account.customerId !== this.id) {
      throw new Error(`Account ${account.id} belongs to ${account.customerId}`);
    }
    this.#accounts.push(account);
  }

  get accounts() {
    return [...this.#accounts];
  }

  getTotalBalance() {
    return this.#accounts.reduce((sum, a) => sum + a.balance, 0);
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      accountIds: this.#accounts.map((a) => a.id), // ids, not objects: no circular refs
    };
  }
}
