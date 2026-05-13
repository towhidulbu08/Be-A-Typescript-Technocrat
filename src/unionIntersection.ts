type UserRole = "admin" | "editor";

const getDashboard = (role: UserRole) => {
  if (role === "admin") {
    return "Admin Dashboard";
  } else if (role === "editor") {
    return "Editor Dashboard";
  } else {
  }
};

getDashboard("editor");

//intersection type

type Employee = {
  name: string;
  id: string;
  phone: string;
};

type Manager = {
  teamSize: number;
  designation: string;
};

type EmployeeManager = Employee & Manager;

const chowDurySir: EmployeeManager = {
  name: "ChowDury Sir",
  id: "123",
  phone: "0179993",
  teamSize: 10,
  designation: "Manager",
};
