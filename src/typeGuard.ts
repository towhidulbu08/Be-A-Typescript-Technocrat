const add = (a: number | string, b: number | string) => {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  } else {
    return a.toString() + b.toString();
  }
};

add(3, 3);
add(3, "3");

type NormalUser = {
  name: "add";
};

type AdminUser = {
  name: "dff";
  role: "admin";
};

const getUserInfo = (user: NormalUser | AdminUser) => {
  if ("role" in user) {
    console.log(`This ${user.name} and his role is: ${user.role}`);
  } else {
    console.log(`${user.name}`);
  }
};
