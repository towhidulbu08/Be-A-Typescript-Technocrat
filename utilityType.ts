type Product = {
  id: number;
  name: string;
  price: string;
  stock: number;
  color?: string;
};

type ProducetSummary = Pick<Product, "id" | "name" | "price">;

type ProductWithoutStock = Omit<Product, "stock">;

type PartialUser = Partial<Product>;
type RequiredUser = Required<Product>;

type ReadOnlyUsser = Readonly<Product>;

type keyValue = Record<"Name" | "age" | "address", string>;

const emtyObj: Record<string, unknown> = {};
