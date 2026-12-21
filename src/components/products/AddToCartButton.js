import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../../store/cartSlice";

function AddToCartButton({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector((state) =>
    state.cart.items.find((i) => i.id === product.id),
  );

  const outOfStock = product.stock === 0;
  const maxReached = inCart && inCart.quantity >= product.stock;

  return (
    <div className="mt-6">
      <button
        onClick={() => dispatch(addItem(product))}
        disabled={outOfStock || maxReached}
        className="w-full rounded-md bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {outOfStock
          ? "Out of stock"
          : maxReached
            ? "Max quantity in cart"
            : "Add to cart"}
      </button>

      {inCart && (
        <p className="mt-2 text-sm text-gray-600">
          {inCart.quantity} in your cart.{" "}
          <Link to="/cart" className="text-indigo-600 hover:underline">
            View cart
          </Link>
        </p>
      )}
    </div>
  );
}

export default AddToCartButton;
