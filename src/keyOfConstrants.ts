type RichPeopleVehicle = {
  car: string;
  bike: string;
  cng: string;
};

type Myvehicle = "bike" | "car" | "cng";

type Myvehicle2 = keyof RichPeopleVehicle;

const myVehicle: Myvehicle2 = "cng";
type User = {
  id: number;
  name: string;
  address: {
    city: string;
  };
};
const user: User = {
  id: 22,
  name: "Mezba",
  address: {
    city: "ctg",
  },
};

const getPropertyFromObj = <T>(obj: T, key: keyof T) => {
  return obj[key];
};

const result1 = getPropertyFromObj(user, "name");
console.log(result1);

const product = {
  brnad: "HP",
};

const student = { id: 222, class: "four" };
const result2 = getPropertyFromObj(product, "brnad");
console.log(result2);

const result3 = getPropertyFromObj(student, "id");
