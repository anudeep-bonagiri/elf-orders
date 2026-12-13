import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/data";
import { getOrderForUser, serializeOrder } from "@/lib/orders";
import { getCurrentUser } from "@/lib/session";

export default async function OrderPage(props: PageProps<"/orders/[id]">) {
  const { id } = await props.params;
  const user = await getCurrentUser();
  if (!user) {
    return (
      <>
        <h1>Sign in to see this order</h1>
        <p>
          <Link href="/">Back to the shop</Link>
        </p>
      </>
    );
  }

  const found = getOrderForUser(id, user);
  if (!found) notFound();
  const order = serializeOrder(found);

  return (
    <div data-order-id={order.id}>
      <p>
        <Link href="/">Back to the shop</Link>
      </p>
      <h1>{`Order #${order.id}`}</h1>
      <div className="card">
        <dl>
          <dt>Customer</dt>
          <dd>{order.customer?.name}</dd>
          <dt>Email</dt>
          <dd>{order.customer?.email}</dd>
          <dt>Ship to</dt>
          <dd>{order.customer?.address}</dd>
          <dt>Status</dt>
          <dd>{order.status}</dd>
          <dt>Placed</dt>
          <dd>{order.placedAt}</dd>
        </dl>
      </div>
      <h2>Items</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th className="num">Qty</th>
            <th className="num">Price</th>
          </tr>
        </thead>
        <tbody>
          {order.lines.map((l) => (
            <tr key={l.itemId}>
              <td>{l.name}</td>
              <td className="num">{l.quantity}</td>
              <td className="num">{formatPrice(l.unitPrice * l.quantity)}</td>
            </tr>
          ))}
          <tr>
            <td>
              <strong>Total</strong>
            </td>
            <td />
            <td className="num">
              <strong>{formatPrice(order.total)}</strong>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
