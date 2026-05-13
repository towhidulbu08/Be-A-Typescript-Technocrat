const user = {
  id: 123,
  name: {
    firstName: "tamim",
    middleName: "sakib",
    lastName: "rahman",
  },
  age: 30,
  profession: "Software Engineer",
};

const {
  name: myName,
  name: { middleName: myMiddleName },
} = user;

console.log(myMiddleName);
console.log(myName);
