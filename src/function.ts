function sum(a: number, b: number): number {
  return a + b;
}

sum(1, 3);

const add = (num1: number, num2: number): number => num1 + num2;

add(5, 7);

//method:

const pooUser = {
  name: "tamim",
  age: 40,
  balance: 0,
  addBalance(value: number): number {
    const totalBalance = (this.balance += value);
    return totalBalance;
  },
};

pooUser.addBalance(10000);

const arr: number[] = [1, 4, 6, 8, 10];

const sarArray = arr.map((elem: number): number => elem * elem);
