import { buildBankFromSeed } from "../src/buildBank.js";
import {
  BankError,
  InsufficientFundsError,
  AccountNotFoundError,
} from "../src/errors.js";

const bank = buildBankFromSeed();

const attempts = [
  () => bank.transfer("ACC1001", "ACC1003", 4500),
  () => bank.transfer("ACC1003", "ACC1001", 800),
  () => bank.transfer("ACC1001", "ACC9999", 10),
  () => bank.transfer("ACC1001", "ACC1003", -5),
  () => bank.transfer("ACC1001", "ACC1001", 10),
];

for (const attempt of attempts) {
  try {
    attempt();
  } catch (e) {
    const kind =
      e instanceof InsufficientFundsError
        ? "funds"
        : e instanceof BankError
          ? "bank"
          : "other";
    console.log(`${e.name} [${kind}]: ${e.message}`);
  }
}

try {
  bank.findAccount("NOPE");
} catch (e) {
  console.log(
    e instanceof AccountNotFoundError,
    e instanceof BankError,
    e instanceof Error,
    e.accountId,
  );
}

console.log(bank.findAccount("ACC1001").balance); // nothing changed after failures
