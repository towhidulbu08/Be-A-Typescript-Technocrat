const discountCalculator = (input: unknown) => {
  if (typeof input === "number") {
    const discountedPrice = input * 0.1;
  } else if (typeof input === "string") {
    const [price] = input.split(" ");
    console.log(Number(price) * 0.1);
  }
};

discountCalculator(100);
discountCalculator("100 Tk");
discountCalculator(null);
