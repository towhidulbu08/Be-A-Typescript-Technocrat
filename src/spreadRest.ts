const fr = ["tanim", "sakib"];

const frSchool = ["sakib", "tamim"];

const colleageFr = ["Mr. X", "Mr. Y ", "Mr. Z"];

fr.push(...frSchool);

console.log(fr);

const user = {
  name: "tamim",
  phoneNumber: "01700000000",
};

const otherInfo = {
  address: "Dhaka, Bangladesh",
  email: "dfdfdfdfdf",
};

const userInfo = {
  ...user,
  ...otherInfo,
  profession: "Software Engineer",
};

console.log(userInfo);

//rest operator:

const sendInvite = (...fr: string[]): void => {
  fr.forEach((friend: string): void => {
    console.log(`Invitation sent to ${friend}`);
  });
};

sendInvite("sakib", "tamim", "Mr. X", "Mr. Y ", "Mr. Z");
