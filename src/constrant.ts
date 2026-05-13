interface Condition {
  id: number;
  name: string;
  dateOfBirth: string;
}

const addStudentToCourse = <T extends Condition>(studentInfo: T) => {
  return {
    course: "Next Level",
    ...studentInfo,
  };
};

const student1 = {
  id: 123,
  name: "Mezba",
  hasPen: true,
};

const student2 = {
  id: 321,
  name: "Jhankar Mahbub",
  hasCar: true,
  isMarried: true,
};

const student3 = {
  hasWatch: true,
  id: 3,
  name: "a",
  dateOfBirth: "d",
};

const result = addStudentToCourse(student3);
