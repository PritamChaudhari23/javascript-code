import { Account } from "./Account.js";
import { accountFromRecord } from "./accountFactory.js";
import { AccountNotFoundError } from "./errors.js";

export class Bank {
  constructor(name, accounts = [], customers = []) {
    this.name = name;
    this.accounts = accounts;
    this.customers = customers;
  }

  addCustomer(customer) {
    this.customers.push(customer);
    return customer;
  }

  findCustomer(id) {
    const customer = this.customers.find((c) => c.id === id);
    if (!customer) throw new Error(`Customer ${id} not found`);
    return customer;
  }

  findAccount(id) {
    const account = this.accounts.find((a) => a.id === id);
    if (!account) throw new AccountNotFoundError(id);
    return account;
  }

  registerAccount(account) {
    this.findCustomer(account.customerId).addAccount(account);
    this.accounts.push(account);
    return account;
  }

  openAccount(details) {
    // details: { type, customerId, balance, minBalance?, overdraftLimit? }
    return this.registerAccount(
      accountFromRecord({ ...details, id: Account.generateId() }),
    );
  }

  transfer(fromId, toId, amount) {
    if (fromId === toId) throw new Error("Cannot transfer to the same account");
    const from = this.findAccount(fromId);
    const to = this.findAccount(toId);
    from.withdraw(amount);
    to.deposit(amount);
    return `Transferred ${amount} from ${fromId} to ${toId}`;
  }
}
