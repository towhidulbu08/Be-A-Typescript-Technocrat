// const createArrayWithStr = (value: string) => [value];

// const createArrayWithNumber = (value: number) => [value];

//Generic Function

const genericFunction = <T, K>(p: T, s: K): [T, K] => [p, s];

genericFunction(4, 5);
console.log(genericFunction("d", 4));

console.log(genericFunction({ name: "Tamim" }, 5));
