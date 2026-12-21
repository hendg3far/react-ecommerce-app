import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiTrash2 } from "react-icons/fi";
import { removeItem, updateQuantity } from "../../store/cartSlice";
import { formatPrice } from "../../utils/formatPrice";
import { getFinalPrice } from "../../utils/getFinalPrice";

function CartItem({ item }) {
  const dispatch = useDispatch();
  const { id, title, price, discountPercentage, thumbnail, stock, quantity } =
    item;

  const unitPrice = getFinalPrice(price, discountPercentage);

  return (
    <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm">
      <Link to={`/products/${id}`} className="shrink-0">
        <img
          src={thumbnail}
          alt={title}
          className="h-24 w-24 rounded-lg bg-gray-100 object-contain"
        />
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/products/${id}`}
            className="font-medium hover:text-indigo-600"
          >
            {title}
          </Link>
          <button
            onClick={() => dispatch(removeItem(id))}
            aria-label={`Remove ${title}`}
            className="text-gray-400 transition hover:text-red-500"
          >
            <FiTrash2 size={18} />
          </button>
        </div>

        <p className="mt-1 text-sm text-gray-500">
          {formatPrice(unitPrice)} each
        </p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center rounded-md border border-gray-300">
            <button
              onClick={() =>
                dispatch(updateQuantity({ id, quantity: quantity - 1 }))
              }
              className="px-3 py-1 hover:bg-gray-100"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="min-w-8 text-center text-sm">{quantity}</span>
            <button
              onClick={() =>
                dispatch(updateQuantity({ id, quantity: quantity + 1 }))
              }
              disabled={quantity >= stock}
              className="px-3 py-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <span className="font-bold text-indigo-600">
            {formatPrice(unitPrice * quantity)}
          </span>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
