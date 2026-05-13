class BankAccount {
  readonly accountNumber: number;
  protected _balance: number;
  public userName: string;

  constructor(accountNumber: number, balance: number, userName: string) {
    this.accountNumber = accountNumber;
    this._balance = balance;
    this.userName = userName;
  }

  getBalance(b: number) {
    return (this._balance += b);
  }
}

class StudentBankAccount extends BankAccount {
  test() {
    this._balance;
  }
}

const tamimAccount = new BankAccount(2333, 500, "tamim");
console.log(tamimAccount.getBalance(500));
