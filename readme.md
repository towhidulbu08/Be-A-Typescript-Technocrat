# TypeScript সম্পূর্ণ লেকচার নোট

> **লেভেল:** Beginner থেকে Advanced  
> **ভাষা:** বাংলা (কোড ইংরেজিতে)  
> **উদ্দেশ্য:** TypeScript শিখে production-ready কোড লেখা

---

## 📚 সূচিপত্র

1. [TypeScript কী এবং কেন শিখবো?](#-অধ্যায়-১-typescript-কী-এবং-কেন-শিখবো)
2. [TypeScript সেটআপ](#-অধ্যায়-২-typescript-সেটআপ)
3. [Basic Types](#-অধ্যায়-৩-basic-types)
4. [Type Inference ও Type Annotation](#-অধ্যায়-৪-type-inference-ও-type-annotation)
5. [Functions](#-অধ্যায়-৫-functions)
6. [Objects ও Interfaces](#-অধ্যায়-৬-objects-ও-interfaces)
7. [Type Aliases](#-অধ্যায়-৭-type-aliases)
8. [Union ও Intersection Types](#-অধ্যায়-৮-union-ও-intersection-types)
9. [Literal Types ও Type Narrowing](#-অধ্যায়-৯-literal-types-ও-type-narrowing)
10. [Enums](#-অধ্যায়-১০-enums)
11. [Generics](#-অধ্যায়-১১-generics)
12. [Classes ও OOP](#-অধ্যায়-১২-classes-ও-oop)
13. [Utility Types](#-অধ্যায়-১৩-utility-types)
14. [Modules ও Namespaces](#-অধ্যায়-১৪-modules-ও-namespaces)
15. [Declaration Files (.d.ts)](#-অধ্যায়-১৫-declaration-files-dts)
16. [Advanced Types](#-অধ্যায়-১৬-advanced-types)
17. [tsconfig.json কনফিগারেশন](#-অধ্যায়-১৭-tsconfigjson-কনফিগারেশন)
18. [Real-world Practice Project](#-অধ্যায়-১৮-real-world-practice-project)

---

## 🎯 অধ্যায় ১: TypeScript কী এবং কেন শিখবো?

### TypeScript কী?

TypeScript হলো JavaScript-এর একটি **superset** — মানে, সব valid JavaScript কোডই valid TypeScript কোড। Microsoft ২০১২ সালে TypeScript তৈরি করে। এটি JavaScript-এ **Static Typing** যোগ করে।

```
JavaScript  ⊂  TypeScript
```

### JavaScript vs TypeScript

| বিষয়         | JavaScript        | TypeScript                      |
| ------------- | ----------------- | ------------------------------- |
| Typing        | Dynamic (runtime) | Static (compile time)           |
| Error ধরা     | Runtime-এ         | Compile time-এ                  |
| IDE Support   | সীমিত             | চমৎকার (autocomplete, refactor) |
| বড় প্রজেক্টে | কঠিন              | সহজ                             |
| Browser বোঝে? | সরাসরি            | না, compile করতে হয়            |

### কেন TypeScript শিখবো?

```javascript
// JavaScript — এই ভুলটা runtime-এ ধরা পড়বে
function add(a, b) {
  return a + b;
}
add(5, "10"); // "510" — বাগ! কিন্তু কোনো error নেই

// TypeScript — এই ভুলটা লেখার সময়ই ধরা পড়বে
function add(a: number, b: number): number {
  return a + b;
}
add(5, "10"); // ❌ Error: Argument of type 'string' is not assignable to parameter of type 'number'
```

### TypeScript কীভাবে কাজ করে?

```
TypeScript Code (.ts)
        ↓
   tsc (Compiler)
        ↓
JavaScript Code (.js)
        ↓
   Browser / Node.js
```

---

## ⚙️ অধ্যায় ২: TypeScript সেটআপ

### ধাপ ১: Node.js ইনস্টল করো

[nodejs.org](https://nodejs.org) থেকে LTS version ডাউনলোড করো।

### ধাপ ২: TypeScript ইনস্টল করো

```bash
# Global ইনস্টল
npm install -g typescript

# Version চেক
tsc --version
```

### ধাপ ৩: প্রথম TypeScript ফাইল

```bash
# ফোল্ডার তৈরি
mkdir my-ts-project
cd my-ts-project

# ফাইল তৈরি
touch hello.ts
```

```typescript
// hello.ts
const message: string = "Hello, TypeScript!";
console.log(message);
```

```bash
# Compile করো
tsc hello.ts

# Run করো
node hello.js
```

### ধাপ ৪: tsconfig.json তৈরি করো

```bash
tsc --init
```

এটি `tsconfig.json` তৈরি করবে। এখন শুধু `tsc` চালালেই সব `.ts` ফাইল compile হবে।

### ts-node দিয়ে সরাসরি চালাও

```bash
npm install -g ts-node

# সরাসরি .ts ফাইল চালাও (compile ছাড়াই)
ts-node hello.ts
```

### প্রজেক্ট স্ট্রাকচার (বেস্ট প্র্যাকটিস)

```
my-ts-project/
├── src/
│   └── index.ts
├── dist/           ← compiled JS যাবে এখানে
├── tsconfig.json
└── package.json
```

---

## 🔤 অধ্যায় ৩: Basic Types

TypeScript-এর মূল type গুলো:

### Primitive Types

```typescript
// string
let name: string = "রাহিম";
let greeting: string = `হ্যালো, ${name}!`;

// number (integer ও float উভয়ই)
let age: number = 25;
let price: number = 99.99;
let hex: number = 0xff;

// boolean
let isStudent: boolean = true;
let hasJob: boolean = false;

// null ও undefined
let nothing: null = null;
let notDefined: undefined = undefined;

// bigint (বড় সংখ্যার জন্য)
let bigNumber: bigint = 9007199254740991n;

// symbol
let uniqueKey: symbol = Symbol("key");
```

### Array

```typescript
// পদ্ধতি ১
let numbers: number[] = [1, 2, 3, 4, 5];

// পদ্ধতি ২ (Generic syntax)
let names: Array<string> = ["করিম", "রহিম", "জহির"];

// Mixed array (যতটা সম্ভব এড়িয়ে চলো)
let mixed: (string | number)[] = ["hello", 1, "world", 2];
```

### Tuple

Tuple হলো fixed-length array যেখানে প্রতিটি index-এর type নির্দিষ্ট।

```typescript
// [string, number] — প্রথমটা string, দ্বিতীয়টা number
let student: [string, number] = ["করিম", 20];

// Destructuring
let [studentName, studentAge] = student;
console.log(studentName); // "করিম"
console.log(studentAge); // 20

// Named tuple (পাঠযোগ্যতার জন্য)
type Point = [x: number, y: number];
let point: Point = [10, 20];
```

### any, unknown, never, void

```typescript
// any — TypeScript-এর type checking বন্ধ করে (এড়িয়ে চলো!)
let anything: any = "hello";
anything = 42; // কোনো error নেই
anything = true; // কোনো error নেই
anything.foo.bar(); // Runtime error হবে কিন্তু TypeScript বলবে না

// unknown — any-র নিরাপদ বিকল্প
let value: unknown = "hello";
// value.toUpperCase(); // ❌ Error! আগে type check করতে হবে
if (typeof value === "string") {
  console.log(value.toUpperCase()); // ✅ এখন ঠিক আছে
}

// void — কোনো value return করে না
function printMessage(msg: string): void {
  console.log(msg);
  // return 42; // ❌ Error
}

// never — কখনো return করে না (error throw বা infinite loop)
function throwError(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {}
}
```

### object ও Object

```typescript
// object type — primitive ছাড়া সব
let obj: object = { name: "করিম" };
// obj.name; // ❌ Error — object type-এ property access করা যায় না

// তাই নির্দিষ্ট shape দাও
let person: { name: string; age: number } = {
  name: "করিম",
  age: 25,
};
console.log(person.name); // ✅ "করিম"
```

---

## 🔍 অধ্যায় ৪: Type Inference ও Type Annotation

### Type Inference (TypeScript নিজে বোঝে)

```typescript
// TypeScript নিজেই বুঝে নেয় এগুলোর type
let city = "ঢাকা"; // string হিসেবে infer করেছে
let score = 100; // number হিসেবে infer করেছে
let isActive = true; // boolean হিসেবে infer করেছে

city = 42; // ❌ Error: Type 'number' is not assignable to type 'string'
```

### Type Annotation (তুমি বলে দাও)

```typescript
// Explicit annotation
let username: string = "রাহিম";
let totalMarks: number = 0;

// Function parameter-এ annotation জরুরি
function greet(name: string): string {
  return `হ্যালো, ${name}!`;
}
```

### কখন কোনটা ব্যবহার করবো?

```typescript
// ✅ Inference-এর উপর ভরসা রাখো যখন initial value আছে
let count = 0;
let items = ["a", "b", "c"];

// ✅ Annotation দাও যখন initial value নেই বা type স্পষ্ট করতে চাও
let userId: number;
let userInput: string | null = null;

// ✅ Function return type সবসময় দাও (best practice)
function calculateTotal(price: number, qty: number): number {
  return price * qty;
}
```

---

## ⚡ অধ্যায় ৫: Functions

### Basic Function Types

```typescript
// Named function
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => a * b;

// Function expression
const divide = function (a: number, b: number): number {
  return a / b;
};
```

### Optional ও Default Parameters

```typescript
// Optional parameter — ? দিয়ে
function greet(name: string, greeting?: string): string {
  return `${greeting ?? "হ্যালো"}, ${name}!`;
}

greet("করিম"); // "হ্যালো, করিম!"
greet("করিম", "স্বাগতম"); // "স্বাগতম, করিম!"

// Default parameter
function createUser(name: string, role: string = "user"): object {
  return { name, role };
}

createUser("রাহিম"); // { name: "রাহিম", role: "user" }
createUser("রাহিম", "admin"); // { name: "রাহিম", role: "admin" }
```

### Rest Parameters

```typescript
// যেকোনো সংখ্যক argument নেওয়া
function sumAll(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

sumAll(1, 2, 3); // 6
sumAll(1, 2, 3, 4, 5); // 15
```

### Function Types

```typescript
// Function type define করা
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;

// Callback হিসেবে function type
function applyOperation(
  a: number,
  b: number,
  operation: MathOperation,
): number {
  return operation(a, b);
}

applyOperation(10, 5, add); // 15
applyOperation(10, 5, subtract); // 5
```

### Overloads

```typescript
// একই function-এর বিভিন্ন signature
function formatInput(input: string): string;
function formatInput(input: number): string;
function formatInput(input: string | number): string {
  if (typeof input === "string") {
    return input.trim().toUpperCase();
  }
  return input.toFixed(2);
}

formatInput("  hello  "); // "HELLO"
formatInput(3.14159); // "3.14"
```

---

## 🏗️ অধ্যায় ৬: Objects ও Interfaces

### Basic Object Type

```typescript
// Inline object type
let person: {
  name: string;
  age: number;
  email?: string; // optional
} = {
  name: "করিম",
  age: 25,
};
```

### Interface

Interface হলো object-এর একটা নামকৃত চুক্তি (contract)।

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number; // optional
  readonly createdAt: Date; // পরিবর্তন করা যাবে না
}

const newUser: User = {
  id: 1,
  name: "রাহিম",
  email: "rahim@example.com",
  createdAt: new Date(),
};

// newUser.createdAt = new Date(); // ❌ Error: Cannot assign to 'createdAt'
newUser.age = 25; // ✅ optional property যোগ করা যায়
```

### Interface Extending

```typescript
interface Animal {
  name: string;
  sound(): string;
}

interface Pet extends Animal {
  owner: string;
}

interface ServiceAnimal extends Animal {
  task: string;
}

// Multiple interface extend
interface ServicePet extends Pet, ServiceAnimal {
  certificationId: string;
}

const myDog: ServicePet = {
  name: "বাদল",
  owner: "করিম",
  task: "গাইড",
  certificationId: "CERT-001",
  sound() {
    return "ঘেউ ঘেউ";
  },
};
```

### Interface for Functions

```typescript
interface Greeting {
  (name: string): string;
}

const sayHello: Greeting = (name) => `হ্যালো, ${name}!`;
```

### Interface Merging (Declaration Merging)

```typescript
interface Config {
  host: string;
}

interface Config {
  port: number;
}

// দুটো merge হয়ে যায়
const config: Config = {
  host: "localhost",
  port: 3000,
};
```

---

## 🏷️ অধ্যায় ৭: Type Aliases

### Basic Type Alias

```typescript
// Primitive-এর জন্য alias
type ID = string | number;
type Percentage = number;

// Object-এর জন্য alias
type Point = {
  x: number;
  y: number;
};

// Function-এর জন্য alias
type Callback = (error: Error | null, result?: string) => void;
```

### Interface vs Type Alias

| বিষয়               | Interface | Type Alias |
| ------------------- | --------- | ---------- |
| Object shape        | ✅        | ✅         |
| Primitive types     | ❌        | ✅         |
| Union types         | ❌        | ✅         |
| Declaration Merging | ✅        | ❌         |
| Extends/Implements  | ✅        | সীমিত      |
| Computed properties | ❌        | ✅         |

```typescript
// Type Alias — union type (Interface দিয়ে সম্ভব না)
type Result = "success" | "error" | "pending";

// Type Alias — intersection
type AdminUser = User & { adminLevel: number };

// Interface — declaration merging (Type Alias দিয়ে সম্ভব না)
interface Window {
  myCustomProp: string;
}
```

> **বেস্ট প্র্যাকটিস:** Object shapes-এর জন্য `interface`, বাকি সব (union, primitive, computed) জন্য `type` ব্যবহার করো।

---

## 🔗 অধ্যায় ৮: Union ও Intersection Types

### Union Types (|)

```typescript
// হয় string, নয়তো number
type StringOrNumber = string | number;

let value: StringOrNumber = "hello";
value = 42; // ✅

// Practical example
type Status = "active" | "inactive" | "banned";

function setUserStatus(userId: number, status: Status): void {
  console.log(`User ${userId} status: ${status}`);
}

setUserStatus(1, "active"); // ✅
setUserStatus(1, "deleted"); // ❌ Error
```

### Discriminated Unions

```typescript
// প্রতিটি variant-এ একটা common "discriminant" field থাকে
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
  }
}

getArea({ kind: "circle", radius: 5 }); // 78.54
getArea({ kind: "rectangle", width: 4, height: 6 }); // 24
```

### Intersection Types (&)

```typescript
type HasName = { name: string };
type HasAge = { age: number };
type HasEmail = { email: string };

// সব property একসাথে
type Person = HasName & HasAge & HasEmail;

const person: Person = {
  name: "করিম",
  age: 25,
  email: "karim@example.com",
};
```

---

## 🎯 অধ্যায় ৯: Literal Types ও Type Narrowing

### Literal Types

```typescript
// Specific value-ই type
type Direction = "north" | "south" | "east" | "west";
type Dice = 1 | 2 | 3 | 4 | 5 | 6;
type BooleanLike = true | false; // = boolean

function move(direction: Direction, steps: number): void {
  console.log(`${direction} দিকে ${steps} কদম`);
}

move("north", 3); // ✅
move("up", 3); // ❌ Error
```

### Type Narrowing

Type Narrowing মানে TypeScript-কে বলা — "এই block-এ আমি জানি এটা এই type।"

```typescript
// typeof narrowing
function processInput(input: string | number): string {
  if (typeof input === "string") {
    // এখানে input: string
    return input.toUpperCase();
  }
  // এখানে input: number
  return input.toFixed(2);
}

// instanceof narrowing
function handleError(error: Error | string): void {
  if (error instanceof Error) {
    // এখানে error: Error
    console.log(error.message);
  } else {
    // এখানে error: string
    console.log(error);
  }
}

// in narrowing
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function makeMove(animal: Fish | Bird): void {
  if ("swim" in animal) {
    animal.swim(); // animal: Fish
  } else {
    animal.fly(); // animal: Bird
  }
}

// Truthiness narrowing
function printLength(str: string | null | undefined): void {
  if (str) {
    // str: string (null ও undefined বাদ গেছে)
    console.log(str.length);
  }
}
```

### Type Predicates (Custom Type Guards)

```typescript
interface Cat {
  meow(): void;
}
interface Dog {
  bark(): void;
}

// Custom type guard function
function isCat(animal: Cat | Dog): animal is Cat {
  return (animal as Cat).meow !== undefined;
}

function makeSound(animal: Cat | Dog): void {
  if (isCat(animal)) {
    animal.meow(); // animal: Cat
  } else {
    animal.bark(); // animal: Dog
  }
}
```

### Assertion Functions

```typescript
function assertIsString(val: unknown): asserts val is string {
  if (typeof val !== "string") {
    throw new Error("Not a string!");
  }
}

function processValue(val: unknown): void {
  assertIsString(val);
  // এখানে val: string (assertion-এর পর)
  console.log(val.toUpperCase());
}
```

---

## 🎨 অধ্যায় ১০: Enums

### Numeric Enum

```typescript
enum Direction {
  Up, // 0
  Down, // 1
  Left, // 2
  Right, // 3
}

console.log(Direction.Up); // 0
console.log(Direction[0]); // "Up" (reverse mapping)

// Custom values
enum StatusCode {
  OK = 200,
  NotFound = 404,
  InternalError = 500,
}
```

### String Enum

```typescript
enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE",
}

function paintWall(color: Color): void {
  console.log(`দেওয়াল ${color} রঙে রাঙানো হচ্ছে`);
}

paintWall(Color.Red); // "দেওয়াল RED রঙে রাঙানো হচ্ছে"
paintWall("RED"); // ❌ Error (string enum-এ direct string চলে না)
```

### Const Enum (Performance-friendly)

```typescript
// Compile time-এ inline হয়ে যায়, কোনো object তৈরি হয় না
const enum Weekday {
  Monday = 1,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
}

const today = Weekday.Monday; // Compiled: const today = 1;
```

### Enum-এর বিকল্প (Modern Approach)

```typescript
// অনেকে Enum-এর বদলে const object পছন্দ করে
const ROLES = {
  ADMIN: "admin",
  USER: "user",
  MODERATOR: "moderator",
} as const;

type Role = (typeof ROLES)[keyof typeof ROLES];
// Role = "admin" | "user" | "moderator"
```

---

## 🧩 অধ্যায় ১১: Generics

Generics হলো TypeScript-এর সবচেয়ে শক্তিশালী feature। এটি type-safe কিন্তু flexible code লিখতে দেয়।

### Basic Generic

```typescript
// Generic ছাড়া (any ব্যবহার করতে হয়)
function identity(arg: any): any {
  return arg;
}

// Generic দিয়ে (type-safe)
function identity<T>(arg: T): T {
  return arg;
}

const result1 = identity<string>("hello"); // result1: string
const result2 = identity<number>(42); // result2: number
const result3 = identity("world"); // TypeScript infer করে: string
```

### Generic Functions

```typescript
// Array-এর প্রথম element return করে
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

first([1, 2, 3]); // number | undefined
first(["a", "b", "c"]); // string | undefined

// দুটো array merge করে
function merge<T, U>(arr1: T[], arr2: U[]): (T | U)[] {
  return [...arr1, ...arr2];
}

merge([1, 2], ["a", "b"]); // (number | string)[]
```

### Generic Interfaces ও Types

```typescript
// Generic interface
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

interface User {
  id: number;
  name: string;
}

// User data-র response
const userResponse: ApiResponse<User> = {
  data: { id: 1, name: "করিম" },
  status: 200,
  message: "Success",
};

// Array response
const usersResponse: ApiResponse<User[]> = {
  data: [
    { id: 1, name: "করিম" },
    { id: 2, name: "রাহিম" },
  ],
  status: 200,
  message: "Success",
};
```

### Generic Constraints

```typescript
// T-কে বলছি: তোমার length property থাকতে হবে
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

getLength("hello"); // 5 (string-এর length আছে)
getLength([1, 2, 3]); // 3 (array-এর length আছে)
getLength(42); // ❌ Error: number-এর length নেই

// keyof constraint
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "করিম", age: 25 };
getProperty(user, "name"); // "করিম" — string type
getProperty(user, "id"); // 1 — number type
getProperty(user, "email"); // ❌ Error: 'email' does not exist
```

### Generic Classes

```typescript
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
console.log(numberStack.pop()); // 2

const stringStack = new Stack<string>();
stringStack.push("hello");
```

### Default Generic Types

```typescript
interface Pagination<T = unknown> {
  items: T[];
  page: number;
  total: number;
}

// T specify না করলে unknown ব্যবহার হবে
const pagination: Pagination = {
  items: [],
  page: 1,
  total: 0,
};
```

---

## 🏛️ অধ্যায় ১২: Classes ও OOP

### Basic Class

```typescript
class Person {
  // Properties
  name: string;
  age: number;
  private email: string; // বাইরে access করা যাবে না

  // Constructor
  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  // Method
  introduce(): string {
    return `আমি ${this.name}, বয়স ${this.age}`;
  }

  getEmail(): string {
    return this.email; // Private-কে method দিয়ে access করো
  }
}

const person = new Person("করিম", 25, "karim@example.com");
console.log(person.introduce()); // "আমি করিম, বয়স 25"
// person.email; // ❌ Error: Property 'email' is private
```

### Access Modifiers

```typescript
class BankAccount {
  public owner: string; // সবাই access করতে পারে (default)
  private balance: number; // শুধু এই class
  protected accountType: string; // এই class ও subclass

  constructor(owner: string, initialBalance: number) {
    this.owner = owner;
    this.balance = initialBalance;
    this.accountType = "savings";
  }

  deposit(amount: number): void {
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}
```

### Shorthand Constructor

```typescript
// বারবার this.x = x লেখা থেকে মুক্তি
class Product {
  constructor(
    public name: string,
    public price: number,
    private stock: number,
    readonly id: string,
  ) {}

  isAvailable(): boolean {
    return this.stock > 0;
  }
}

const laptop = new Product("Laptop", 50000, 10, "PRD-001");
```

### Getters ও Setters

```typescript
class Circle {
  private _radius: number;

  constructor(radius: number) {
    this._radius = radius;
  }

  get radius(): number {
    return this._radius;
  }

  set radius(value: number) {
    if (value <= 0) {
      throw new Error("Radius must be positive");
    }
    this._radius = value;
  }

  get area(): number {
    return Math.PI * this._radius ** 2;
  }
}

const circle = new Circle(5);
console.log(circle.radius); // 5
console.log(circle.area); // 78.54
circle.radius = 10; // setter call হয়
circle.radius = -1; // ❌ Error thrown
```

### Inheritance (উত্তরাধিকার)

```typescript
class Animal {
  constructor(public name: string) {}

  speak(): string {
    return `${this.name} কিছু একটা বলছে`;
  }

  move(distance: number = 0): void {
    console.log(`${this.name} ${distance} মিটার সরে গেল`);
  }
}

class Dog extends Animal {
  constructor(
    name: string,
    public breed: string,
  ) {
    super(name); // Parent constructor call করতেই হবে
  }

  // Override
  speak(): string {
    return `${this.name} বলছে: ঘেউ ঘেউ!`;
  }

  fetch(): void {
    console.log(`${this.name} বল নিয়ে এলো`);
  }
}

const myDog = new Dog("বাদল", "Labrador");
console.log(myDog.speak()); // "বাদল বলছে: ঘেউ ঘেউ!"
myDog.move(10); // "বাদল 10 মিটার সরে গেল"
myDog.fetch(); // "বাদল বল নিয়ে এলো"
```

### Abstract Classes

```typescript
abstract class Shape {
  abstract getArea(): number; // Subclass-এ implement করতে হবে
  abstract getPerimeter(): number;

  describe(): string {
    return `এই shape-এর আয়তন ${this.getArea().toFixed(2)}`;
  }
}

class Rectangle extends Shape {
  constructor(
    private width: number,
    private height: number,
  ) {
    super();
  }

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

// const shape = new Shape(); // ❌ Error: Cannot instantiate abstract class
const rect = new Rectangle(5, 10);
console.log(rect.describe()); // "এই shape-এর আয়তন 50.00"
```

### Implementing Interfaces

```typescript
interface Serializable {
  serialize(): string;
  deserialize(data: string): void;
}

interface Printable {
  print(): void;
}

class Document implements Serializable, Printable {
  private content: string = "";

  serialize(): string {
    return JSON.stringify({ content: this.content });
  }

  deserialize(data: string): void {
    const parsed = JSON.parse(data);
    this.content = parsed.content;
  }

  print(): void {
    console.log(this.content);
  }
}
```

### Static Members

```typescript
class Counter {
  private static count: number = 0;

  constructor() {
    Counter.count++;
  }

  static getCount(): number {
    return Counter.count;
  }

  static reset(): void {
    Counter.count = 0;
  }
}

new Counter();
new Counter();
new Counter();
console.log(Counter.getCount()); // 3
Counter.reset();
console.log(Counter.getCount()); // 0
```

---

## 🛠️ অধ্যায় ১৩: Utility Types

TypeScript-এ built-in utility types আছে যেগুলো common type transformations করে।

### Partial\<T>

সব property optional করে দেয়।

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// Update করার সময় সব field দরকার নাও হতে পারে
function updateUser(id: number, updates: Partial<User>): void {
  console.log(`User ${id} updated:`, updates);
}

updateUser(1, { name: "নতুন নাম" }); // ✅
updateUser(1, { email: "new@email.com", age: 30 }); // ✅
```

### Required\<T>

সব optional property-কে required করে দেয়।

```typescript
interface Config {
  host?: string;
  port?: number;
  debug?: boolean;
}

type RequiredConfig = Required<Config>;
// { host: string; port: number; debug: boolean; }
```

### Readonly\<T>

সব property readonly করে দেয়।

```typescript
interface Point {
  x: number;
  y: number;
}

const origin: Readonly<Point> = { x: 0, y: 0 };
// origin.x = 5; // ❌ Error: Cannot assign to 'x' because it is a read-only property
```

### Pick\<T, K>

নির্দিষ্ট property গুলো নেয়।

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

// Password বাদ দিয়ে public profile
type PublicProfile = Pick<User, "id" | "name" | "email">;
// { id: number; name: string; email: string; }
```

### Omit\<T, K>

নির্দিষ্ট property গুলো বাদ দেয়।

```typescript
// Password বাদ দিয়ে বাকি সব
type SafeUser = Omit<User, "password">;
// { id: number; name: string; email: string; createdAt: Date; }
```

### Record\<K, V>

Key-Value mapping তৈরি করে।

```typescript
type Scores = Record<string, number>;
const studentScores: Scores = {
  করিম: 85,
  রাহিম: 92,
  জহির: 78,
};

// Specific keys-এর জন্য
type PageInfo = Record<
  "home" | "about" | "contact",
  { title: string; url: string }
>;
```

### Exclude\<T, U>

Union থেকে কিছু type বাদ দেয়।

```typescript
type AllStatus = "pending" | "active" | "inactive" | "banned";
type ActiveStatus = Exclude<AllStatus, "banned" | "inactive">;
// "pending" | "active"
```

### Extract\<T, U>

Union থেকে নির্দিষ্ট type রাখে।

```typescript
type StringOrNumber = string | number | boolean;
type OnlyStringOrNumber = Extract<StringOrNumber, string | number>;
// string | number
```

### NonNullable\<T>

null ও undefined বাদ দেয়।

```typescript
type MaybeString = string | null | undefined;
type DefinitelyString = NonNullable<MaybeString>;
// string
```

### ReturnType\<T>

Function-এর return type বের করে।

```typescript
function createUser(name: string, age: number) {
  return { id: Math.random(), name, age, createdAt: new Date() };
}

type User = ReturnType<typeof createUser>;
// { id: number; name: string; age: number; createdAt: Date; }
```

### Parameters\<T>

Function-এর parameter types বের করে।

```typescript
function sendEmail(to: string, subject: string, body: string): void {}

type EmailParams = Parameters<typeof sendEmail>;
// [to: string, subject: string, body: string]
```

---

## 📦 অধ্যায় ১৪: Modules ও Namespaces

### ES Modules

```typescript
// math.ts — export করা
export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export const PI = 3.14159;

// Default export
export default class Calculator {
  add(a: number, b: number) {
    return a + b;
  }
}
```

```typescript
// index.ts — import করা
import Calculator, { add, subtract, PI } from "./math";
import * as MathUtils from "./math"; // সব কিছু একসাথে

console.log(add(5, 3)); // 8
console.log(MathUtils.PI); // 3.14159
const calc = new Calculator();
calc.add(10, 5); // 15
```

### Re-exporting

```typescript
// index.ts — barrel export pattern
export { add, subtract } from "./math";
export { User, createUser } from "./user";
export { Product } from "./product";

// এখন বাইরে থেকে একটা জায়গা থেকেই সব import করা যাবে
import { add, User, Product } from "./";
```

### Type-only Imports/Exports

```typescript
// শুধু type import করা (runtime-এ কোনো code generate হবে না)
import type { User } from "./types";
export type { User };
```

---

## 📝 অধ্যায় ১৫: Declaration Files (.d.ts)

### Declaration File কী?

`.d.ts` ফাইলে শুধু type information থাকে, কোনো implementation থাকে না। JavaScript library-গুলোকে TypeScript-এ ব্যবহার করার জন্য এটা দরকার।

```typescript
// math-utils.d.ts
declare function add(a: number, b: number): number;
declare function subtract(a: number, b: number): number;
declare const PI: number;

declare class Calculator {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
}

export { add, subtract, PI, Calculator };
```

### DefinitelyTyped

Popular JavaScript libraries-এর declaration files `@types` package-এ পাওয়া যায়।

```bash
# lodash-এর types install করো
npm install --save-dev @types/lodash

# এখন TypeScript-এ ব্যবহার করো
import _ from "lodash";
_.chunk([1, 2, 3, 4], 2); // TypeScript বুঝতে পারবে
```

---

## 🚀 অধ্যায় ১৬: Advanced Types

### Mapped Types

```typescript
// প্রতিটি property-তে একটা transformation apply করো
type Optional<T> = {
  [K in keyof T]?: T[K];
};

type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

interface User {
  id: number;
  name: string;
  email: string;
}

type OptionalUser = Optional<User>;
// { id?: number; name?: string; email?: string; }

type NullableUser = Nullable<User>;
// { id: number | null; name: string | null; email: string | null; }
```

### Conditional Types

```typescript
// T extends U ? TrueType : FalseType
type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false

// Practical example
type UnwrapArray<T> = T extends Array<infer U> ? U : T;

type NumberFromArray = UnwrapArray<number[]>; // number
type JustString = UnwrapArray<string>; // string
```

### Template Literal Types

```typescript
type EventName = "click" | "focus" | "blur";
type Handler = `on${Capitalize<EventName>}`;
// "onClick" | "onFocus" | "onBlur"

// API endpoint generator
type ApiEndpoint = "/users" | "/products" | "/orders";
type GetEndpoint = `GET ${ApiEndpoint}`;
type PostEndpoint = `POST ${ApiEndpoint}`;
// "GET /users" | "GET /products" | "GET /orders"
```

### infer Keyword

```typescript
// Function-এর return type বের করো
type ReturnTypeOf<T> = T extends (...args: any[]) => infer R ? R : never;

function getUser() {
  return { id: 1, name: "করিম" };
}

type UserType = ReturnTypeOf<typeof getUser>;
// { id: number; name: string; }

// Promise-এর inner type বের করো
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Resolved = UnwrapPromise<Promise<string>>; // string
type NotPromise = UnwrapPromise<number>; // number
```

### Recursive Types

```typescript
// Tree structure
type TreeNode<T> = {
  value: T;
  children?: TreeNode<T>[];
};

const tree: TreeNode<number> = {
  value: 1,
  children: [
    { value: 2, children: [{ value: 4 }, { value: 5 }] },
    { value: 3, children: [{ value: 6 }] },
  ],
};

// JSON type
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };
```

---

## ⚙️ অধ্যায় ১৭: tsconfig.json কনফিগারেশন

### গুরুত্বপূর্ণ Options

```json
{
  "compilerOptions": {
    // Target JavaScript version
    "target": "ES2020",

    // Module system
    "module": "commonjs", // Node.js-এর জন্য
    // "module": "ESNext",      // Modern browser/bundler-এর জন্য

    // Output directory
    "outDir": "./dist",

    // Source directory
    "rootDir": "./src",

    // Strict mode (সবসময় চালু রাখো!)
    "strict": true,

    // Strict mode-এর অংশ
    "strictNullChecks": true, // null/undefined আলাদাভাবে handle করতে হবে
    "noImplicitAny": true, // any type explicitly দিতে হবে
    "strictFunctionTypes": true,

    // Module resolution
    "moduleResolution": "node",
    "esModuleInterop": true, // CommonJS ও ES Module compatibility

    // Source maps (debugging-এর জন্য)
    "sourceMap": true,

    // Declaration files তৈরি করবে
    "declaration": true,
    "declarationDir": "./types",

    // Paths alias (import সহজ করতে)
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@utils/*": ["src/utils/*"]
    },

    // Extra checks
    "noUnusedLocals": true, // Unused variables-এ error
    "noUnusedParameters": true, // Unused parameters-এ error
    "noImplicitReturns": true, // সব code path-এ return থাকতে হবে

    // Decorators (Angular, NestJS-এর জন্য)
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,

    // Lib (Browser API গুলো include করো)
    "lib": ["ES2020", "DOM", "DOM.Iterable"],

    // Skip type checking for node_modules
    "skipLibCheck": true
  },

  // কোন ফাইল compile করবে
  "include": ["src/**/*"],

  // কোন ফাইল বাদ দেবে
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

### Recommended tsconfig.json (শুরু করার জন্য)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "sourceMap": true,
    "declaration": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

---

## 🎓 অধ্যায় ১৮: Real-world Practice Project

### Project: Simple Task Manager (CLI)

ফাইল স্ট্রাকচার:

```
task-manager/
├── src/
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── storage.ts
│   ├── services/
│   │   └── taskService.ts
│   └── index.ts
├── tsconfig.json
└── package.json
```

```typescript
// src/types/index.ts
export type TaskStatus = "todo" | "in-progress" | "done";
export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
}

export type CreateTaskInput = Omit<Task, "id" | "createdAt" | "updatedAt"> &
  Partial<Pick<Task, "status">>;

export type UpdateTaskInput = Partial<Omit<Task, "id" | "createdAt">>;

export interface TaskFilter {
  status?: TaskStatus;
  priority?: Priority;
  search?: string;
}
```

```typescript
// src/services/taskService.ts
import { Task, CreateTaskInput, UpdateTaskInput, TaskFilter } from "../types";
import { randomUUID } from "crypto";

export class TaskService {
  private tasks: Map<string, Task> = new Map();

  createTask(input: CreateTaskInput): Task {
    const task: Task = {
      ...input,
      id: randomUUID(),
      status: input.status ?? "todo",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tasks.set(task.id, task);
    return task;
  }

  getTask(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  updateTask(id: string, updates: UpdateTaskInput): Task | null {
    const task = this.tasks.get(id);
    if (!task) return null;

    const updatedTask: Task = {
      ...task,
      ...updates,
      updatedAt: new Date(),
    };

    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  deleteTask(id: string): boolean {
    return this.tasks.delete(id);
  }

  listTasks(filter?: TaskFilter): Task[] {
    let tasks = Array.from(this.tasks.values());

    if (filter?.status) {
      tasks = tasks.filter((t) => t.status === filter.status);
    }

    if (filter?.priority) {
      tasks = tasks.filter((t) => t.priority === filter.priority);
    }

    if (filter?.search) {
      const query = filter.search.toLowerCase();
      tasks = tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query),
      );
    }

    return tasks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  getStats(): Record<TaskStatus, number> {
    const stats: Record<TaskStatus, number> = {
      todo: 0,
      "in-progress": 0,
      done: 0,
    };

    for (const task of this.tasks.values()) {
      stats[task.status]++;
    }

    return stats;
  }
}
```

```typescript
// src/index.ts
import { TaskService } from "./services/taskService";

const service = new TaskService();

// Task তৈরি করো
const task1 = service.createTask({
  title: "TypeScript শেখো",
  description: "সম্পূর্ণ TypeScript লেকচার শেষ করো",
  priority: "high",
  status: "in-progress",
});

const task2 = service.createTask({
  title: "Project বানাও",
  priority: "medium",
});

// Update করো
service.updateTask(task1.id, { status: "done" });

// List করো
console.log("সব task:", service.listTasks());
console.log("Stats:", service.getStats());
```

---

## 📌 Quick Reference

### Type Cheatsheet

```typescript
// Primitives
string, number, boolean, null, undefined, symbol, bigint

// Any & Unknown
any      → type checking বন্ধ (এড়িয়ে চলো)
unknown  → type-safe any (ব্যবহার করো)

// Arrays
number[]        → number-এর array
Array<string>   → string-এর array (same thing)
[string, number] → tuple

// Functions
(a: number) => void    → void return
(a: string) => string  → string return

// Union & Intersection
A | B   → A অথবা B
A & B   → A এবং B উভয়

// Type Modifiers
?   → optional
readonly → পরিবর্তন করা যাবে না

// Utility Types
Partial<T>          → সব optional
Required<T>         → সব required
Readonly<T>         → সব readonly
Pick<T, K>          → কিছু property নাও
Omit<T, K>          → কিছু property বাদ দাও
Record<K, V>        → key-value map
Exclude<T, U>       → union থেকে বাদ দাও
Extract<T, U>       → union থেকে রাখো
NonNullable<T>      → null/undefined বাদ দাও
ReturnType<T>       → function-এর return type
Parameters<T>       → function-এর parameter types
```

---

## 🎯 পরবর্তী পদক্ষেপ

১. **Practice করো:** [TypeScript Playground](https://www.typescriptlang.org/play) এ কোড লেখো
২. **Official Docs:** [typescriptlang.org/docs](https://www.typescriptlang.org/docs) 3. **Framework শেখো:** React + TypeScript অথবা Node.js + Express + TypeScript 4. **Real Project বানাও:** REST API, CLI tool, অথবা React app 5. **Type Challenges:** [type-challenges](https://github.com/type-challenges/type-challenges) সমাধান করো

---

> **মনে রাখো:** TypeScript শেখা মানে শুধু type লেখা নয় — এটা তোমার চিন্তাভাবনাকে আরো structured করে। প্রতিদিন একটু একটু practice করো, ভুল হলে সমস্যা নেই — compiler তোমাকে সাহায্য করবে! 🚀

---

_সর্বশেষ আপডেট: TypeScript 5.x_
