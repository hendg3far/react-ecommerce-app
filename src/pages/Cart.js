import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartItems } from "../store/cartSlice";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";

function Cart() {
  const items = useSelector(selectCartItems);

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="font-condensed text-3xl font-bold">
          Your cart is empty
        </h1>
        <p className="mt-2 text-gray-500">
          Looks like you haven't added anything yet.
        </p>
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
      <h1 className="font-condensed mb-6 text-3xl font-bold">Shopping cart</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <ul className="flex flex-col gap-4 lg:col-span-2">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <CartSummary />
      </div>
    </div>
  );
}

export default Cart;
