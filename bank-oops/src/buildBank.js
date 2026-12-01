import { customers, accounts } from "../data/seed.js";
import { Bank } from "./Bank.js";
import { Customer } from "./Customer.js";
import { accountFromRecord } from "./AccountFactory.js";

export function buildBankFromSeed(name = "DemoBank") {
  const bank = new Bank(name);
  customers.forEach((c) =>
    bank.addCustomer(new Customer(c.id, c.name, c.email)),
  );
  accounts.forEach((rec) => bank.registerAccount(accountFromRecord(rec)));
  return bank;
}
