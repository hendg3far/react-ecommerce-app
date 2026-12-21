import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  selectCartCount,
  selectCartTotal,
} from "../../store/cartSlice";
import { formatPrice } from "../../utils/formatPrice";

function CartSummary() {
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);

  return (
    <aside className="h-fit rounded-xl bg-white p-6 shadow-sm">
      <h2 className="font-condensed text-2xl font-bold">Order summary</h2>

      <div className="mt-4 flex justify-between text-sm text-gray-600">
        <span>Items ({count})</span>
        <span>{formatPrice(total)}</span>
      </div>

      <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
        <span>Total</span>
        <span className="text-indigo-600">{formatPrice(total)}</span>
      </div>

      <Link
        to="/checkout"
        className="mt-6 block rounded-md bg-indigo-600 px-6 py-3 text-center font-medium text-white transition hover:bg-indigo-500"
      >
        Proceed to checkout
      </Link>

      <button
        onClick={() => dispatch(clearCart())}
        className="mt-3 w-full text-sm text-gray-500 transition hover:text-red-500"
      >
        Clear cart
      </button>
    </aside>
  );
}

export default CartSummary;
