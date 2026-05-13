class BankAccount {
  readonly accountNumber: number;
  protected _balance: number;
  public userName: string;

  constructor(accountNumber: number, balance: number, userName: string) {
    this.accountNumber = accountNumber;
    this._balance = balance;
    this.userName = userName;
  }

  // addBalance(b: number) {
  //   this._balance += b;
  // }

  set addBalance(digit: number) {
    this._balance += digit;
  }

  get getBalance() {
    return this._balance;
  }
}

class StudentBankAccount extends BankAccount {
  test() {
    this._balance;
  }
}

const tamimAccount = new BankAccount(2333, 500, "tamim");
tamimAccount.addBalance = 500;
console.log(tamimAccount.getBalance);
