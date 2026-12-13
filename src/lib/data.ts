// In-memory fixtures. Every name, email and address here is fake.

export type Role = "customer" | "admin";

export type User = {
  username: string;
  name: string;
  email: string;
  address: string;
  role: Role;
};

export type CatalogItem = {
  id: number;
  name: string;
  price: number; // cents
};

export type OrderLine = {
  itemId: number;
  name: string;
  quantity: number;
  unitPrice: number; // cents
};

export type Order = {
  id: string;
  owner: string;
  status: "processing" | "wrapped" | "shipped";
  placedAt: string;
  lines: OrderLine[];
};

export const users: User[] = [
  {
    username: "alice",
    name: "Alice Example",
    email: "alice@example.test",
    address: "1 Peppermint Path, Testville, ZZ 00000",
    role: "customer",
  },
  {
    username: "bob",
    name: "Bob Sample",
    email: "bob@example.test",
    address: "22 Tinsel Terrace, Testville, ZZ 00000",
    role: "customer",
  },
  {
    username: "admin",
    name: "Head Elf",
    email: "admin@example.test",
    address: "Workshop 0, Testville, ZZ 00000",
    role: "admin",
  },
];

export const catalog: CatalogItem[] = [
  { id: 1, name: "Wool mittens", price: 1800 },
  { id: 2, name: "Wooden sled", price: 4900 },
  { id: 3, name: "Cocoa sampler", price: 1200 },
  { id: 4, name: "Tree lights, 50 ft", price: 2600 },
];

function line(itemId: number, quantity: number): OrderLine {
  const item = catalog.find((c) => c.id === itemId)!;
  return { itemId, name: item.name, quantity, unitPrice: item.price };
}

export const orders: Order[] = [
  { id: "1001", owner: "alice", status: "wrapped", placedAt: "2026-12-01", lines: [line(2, 1), line(1, 2)] },
  { id: "1002", owner: "alice", status: "processing", placedAt: "2026-12-09", lines: [line(3, 3)] },
  { id: "2001", owner: "bob", status: "shipped", placedAt: "2026-11-28", lines: [line(4, 1)] },
  { id: "2002", owner: "bob", status: "processing", placedAt: "2026-12-10", lines: [line(1, 1)] },
];

export function findUser(username: string): User | undefined {
  return users.find((u) => u.username === username);
}

export function orderTotal(order: Order): number {
  return order.lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
