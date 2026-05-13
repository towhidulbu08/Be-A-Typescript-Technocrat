let anything: any;
anything = "ad";

(anything as string).toLocaleLowerCase();

const kgToConverter = (input: string | number): string | number | undefined => {
  if (typeof input === "number") {
    return input * 1000;
  } else if (typeof input === "string") {
    const [value] = input.split(" ");

    return `Converted output is: ${Number(value) * 1000}`;
  }
};

const result1 = kgToConverter(2) as number;

const result2 = kgToConverter("2 kg") as string;
