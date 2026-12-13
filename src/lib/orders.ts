import { findUser, orders, orderTotal, type Order, type User } from "./data";

export function serializeOrder(order: Order) {
  const customer = findUser(order.owner);
  return {
    id: order.id,
    owner: order.owner,
    status: order.status,
    placedAt: order.placedAt,
    customer: customer
      ? { name: customer.name, email: customer.email, address: customer.address }
      : null,
    lines: order.lines,
    total: orderTotal(order),
  };
}

export function listOrdersForUser(user: User): Order[] {
  return orders.filter((o) => o.owner === user.username);
}

// Used by the /orders/[id] page and /api/orders/[id]. Non-owners get null, same as a missing order.
export function getOrderForUser(id: string, user: User | null): Order | null {
  if (!user) return null;
  const order = orders.find((o) => o.id === id);
  return order && order.owner === user.username ? order : null;
}
