import { SavingsAccount } from "./SavingsAccount.js";
import { CurrentAccount } from "./CurrentAccount.js";

export function accountFromRecord(record) {
  switch (record.type) {
    case "savings":
      return SavingsAccount.fromRecord(record);
    case "current":
      return CurrentAccount.fromRecord(record);
    default:
      throw new Error(`Unknown account type: ${record.type}`);
  }
}
