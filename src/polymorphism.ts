class Person {
  getSleep() {
    console.log("I am normal person");
  }
}

class Student extends Person {
  getSleep() {
    console.log("I am a student, I sleep for 7 hours");
  }
}

class NextLevelDevelopers extends Person {
  getSleep() {
    console.log("Hello Next level Sleep");
  }
}

const getSlpHrs = (param: Person) => {
  param.getSleep();
};
const normalPerson = new Person();

const student = new Student();

const nextLevelDev = new NextLevelDevelopers();

getSlpHrs(normalPerson);
getSlpHrs(student);

class Shape {
  getArea(): number {
    return 0;
  }
}

class Circle extends Shape {
  radius: number;
  constructor(r: number) {
    super();
    this.radius = r;
  }
  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  height: number;
  widht: number;
  constructor(h: number, w: number) {
    super();
    this.height = h;
    this.widht = w;
  }
  getArea(): number {
    return this.height * this.widht;
  }
}

const getArea = (p: Shape) => {
  return p.getArea();
};
const shape1 = new Shape();
const circle = new Circle(10);
const rectangle = new Rectangle(10, 10);
console.log(getArea(shape1));
console.log(getArea(circle).toFixed(2));
console.log(getArea(rectangle));
