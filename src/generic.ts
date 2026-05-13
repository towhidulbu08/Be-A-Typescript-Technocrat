type GenericArray<T> = Array<T>;

const friends: string[] = ["A", "B", "C"];

const friendsGeneric: GenericArray<string> = ["Mr. X", "Mr.Z"];

const rollNumbers: number[] = [1, 2, 3, 4, 5, 6];

const rollNumberGeneric: GenericArray<number> = [3, 34, 4];

const isEligibleList: boolean[] = [true, false];

const isEligbleGeneric: GenericArray<boolean> = [true, false];

type Coordinates<X, Y> = [X, Y];

const coodinates: Coordinates<number, number> = [20, 30];

const coordinates2: Coordinates<string, string> = ["dad", "dd"];

type User = { name: string; age: number };

const userList: GenericArray<User> = [
  {
    name: "Mr. X",
    age: 22,
  },
  {
    name: "Mr. Y",
    age: 34,
  },
];
