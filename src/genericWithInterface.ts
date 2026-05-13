interface Developer<T, X = null> {
  name: string;
  salary: number;
  device: {
    brand: string;
    model: string;
    releasedYear: string;
  };
  smartWatch: T;
  bike?: X;
}

interface WithoutBrand {
  heartRate: string;
  stopwatch: boolean;
}

interface Bike {
  brand: string;
  model: string;
}
const poorDeveloper: Developer<WithoutBrand, Bike> = {
  name: "Mr. Poor",
  salary: 14,
  device: {
    brand: "lenovo",
    model: "A21",
    releasedYear: "2010",
  },
  smartWatch: {
    heartRate: "200",
    stopwatch: true,
  },
};

interface Applewatch {
  heartRate: string;
  callSuppotr: boolean;
  AiFeature: boolean;
}
const richDeveloper: Developer<Applewatch> = {
  name: "Mr. Rich",
  salary: 14,
  device: {
    brand: "Mac",
    model: "X21",
    releasedYear: "2026",
  },
  smartWatch: {
    heartRate: "200",
    callSuppotr: true,
    AiFeature: true,
  },
  bike: null,
};
