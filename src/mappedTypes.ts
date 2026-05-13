type AreaOfNum = {
  height: number;
  width: number;
};

const user = {
  id: 222,
};
user["id"];

type height = AreaOfNum["height"];

// type AreaOfString={
//   height:string;
//   width:string;
// }

type AreaOfString = {
  [key in keyof AreaOfNum]: string;
};

// type AreaOfBoolean={
//   height:boolean;
//   width:boolean;
// }

type Area<T> = {
  [key in keyof T]: T[key];
};
interface B {
  height: string;
  widht: number;
}
const area1: Area<B> = {
  height: "50",
  widht: 40,
};
