import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from "../store/cartSlice";
import { formatPrice } from "../utils/formatPrice";
import { getFinalPrice } from "../utils/getFinalPrice";
import CheckoutForm from "../components/checkout/CheckoutForm";

function Checkout() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);

  const [order, setOrder] = useState(null);

  const handleSubmit = (shipping) => {
    const orderId = String(Date.now()).slice(-6);
    setOrder({ id: orderId, total, count, city: shipping.city });
    dispatch(clearCart());
  };

  if (order) {
    return (
      <div className="mx-auto max-w-lg rounded-xl bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">
          ✓
        </div>
        <h1 className="font-condensed mt-4 text-3xl font-bold">
          Order placed!
        </h1>
        <p className="mt-2 text-gray-600">
          Thank you, your order <b>#{order.id}</b> ({order.count} items,{" "}
          {formatPrice(order.total)}) will be delivered to {order.city}.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/products"
            className="rounded-md bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-500"
          >
            Continue shopping
          </Link>
          <Link
            to="/"
            className="rounded-md border border-gray-300 px-6 py-3 font-medium transition hover:bg-gray-100"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="font-condensed text-3xl font-bold">
          Nothing to checkout
        </h1>
        <p className="mt-2 text-gray-500">Your cart is empty.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-md bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-500"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-condensed mb-6 text-3xl font-bold">Checkout</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CheckoutForm
            defaultName={`${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim()}
            onSubmit={handleSubmit}
          />
        </div>

        <aside className="h-fit rounded-xl bg-white p-6 shadow-sm">
          <h2 className="font-condensed text-2xl font-bold">Your order</h2>

          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-2">
                <span className="text-gray-700">
                  {item.title} × {item.quantity}
                </span>
                <span className="font-medium">
                  {formatPrice(
                    getFinalPrice(item.price, item.discountPercentage) *
                      item.quantity,
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
            <span>Total</span>
            <span className="text-indigo-600">{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Checkout;
