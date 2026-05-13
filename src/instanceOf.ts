class Person {
  name: string;
  constructor(name: string) {
    this.name = name;
  }

  getSleep(numOfHours: number) {
    console.log(`${this.name} daily ${numOfHours} hours Sleep`);
  }
}

class Teacher extends Person {
  constructor(name: string) {
    super(name);
  }
  takeClass(numOfHours: number) {
    console.log(`${this.name} daily ${numOfHours} hours Class Ney`);
  }
}

class Student extends Person {
  constructor(name: string) {
    super(name);
  }

  doStudy(numOfHours: number) {
    console.log(`${this.name} daily ${numOfHours} hours Study`);
  }
}

const isStudent = (user: Person) => {
  return user instanceof Student; //user is student
};

const getUseInfo = (user: Person) => {
  if (isStudent(user)) {
    user.doStudy(20);
  } else if (user instanceof Teacher) {
    user.takeClass(5);
  } else {
    user.getSleep(8);
  }
};

const studentOne = new Student("Mr. X");

const teacherOne = new Teacher("Mr. Teacher");

getUseInfo(teacherOne);

//function guard
