export class BankError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class InsufficientFundsError extends BankError {
  constructor(message, accountId) {
    super(message);
    this.accountId = accountId;
  }
}

export class AccountNotFoundError extends BankError {
  constructor(accountId) {
    super(`Account ${accountId} not found`);
    this.accountId = accountId;
  }
}

export class InvalidAmountError extends BankError {
  constructor() {
    super("Amount must be a positive number");
  }
}
