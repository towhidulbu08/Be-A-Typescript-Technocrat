class BankAccount {
  readonly accountNumber: number;
  protected balance: number;
  public userName: string;

  constructor(accountNumber: number, balance: number, userName: string) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.userName = userName;
  }

  getBalance(b: number) {
    return (this.balance += b);
  }
}

class StudentBankAccount extends BankAccount {
  test() {
    this.balance;
  }
}

const tamimAccount = new BankAccount(2333, 500, "tamim");
console.log(tamimAccount.getBalance(500));
