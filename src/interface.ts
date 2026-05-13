type User = {
  name: string;
  age: number;
};

type UserWithRole = User & Role;

const user1: UserWithRole = {
  name: "John",
  age: 30,
  role: "admin",
};

interface IUser {
  name: string;
  age: number;
}

type Role = {
  role: "admin";
};

const user2: IUser = {
  name: "Tamim",
  age: 34,
};

interface IuserWithRole extends IUser {
  role: "admin" | "user";
}

const user3: IuserWithRole = {
  name: "Tamim",
  age: 100,
  role: "admin",
};

//function

type Add = (a: number, b: number) => number;

interface IAdd {
  (a: number, b: number): number;
}

const add: IAdd = (c, d) => c + d;

type Friends = string[];

interface ObjFriend {
  [key: number]: string;
}

const friends: ObjFriend = ["A", "B", "C"];
