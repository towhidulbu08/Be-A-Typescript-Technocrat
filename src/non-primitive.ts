// enum Direction {
//   Up,
//   Down,
//   Left,
//   Right
// }

// let move: Direction = Direction.Up;
// console.log(move); // 0 (default starts from 0)
// Custom values also possible:

// enum Status {
//   Active = "ACTIVE",
//   Inactive = "INACTIVE"
// }

// let s: Status = Status.Active;
// console.log(s); // "ACTIVE"

let bazarList: string[] = ["apple", "banana", "orange"];

// bazarList.push(3); // Error: Argument of type 'number' is not assignable to parameter of type 'string'.

let mixedArray: (string | number)[] = ["hello", 42, "world", 3.14];

let coordinates: [number, number] = [40.7128, -74.006]; // Tuple for latitude and longitude

//reference types:

const user: {
  firstName: string;
  middleName?: string; //optional type
  lastName: string;
  age: 40; // literal type
} = {
  firstName: "tamim",
  age: 40,
  lastName: "karim",
};
// user.age=41;

// const user: {
//   firstName: string;
//   middleName?: string; //optional type
//   lastName: string;
//   readonly age: number; // literal type
// } = {
//   firstName: "tamim",
//   age: 40,
//   lastName: "karim",
// };

//user.age= 41; // Error: Cannot assign to 'age' because it is a read-only property.
