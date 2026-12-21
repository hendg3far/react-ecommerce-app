import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import { getFinalPrice } from "../../utils/getFinalPrice";

function ProductCard({ product }) {
  const {
    id,
    title,
    category,
    price,
    discountPercentage,
    rating,
    stock,
    thumbnail,
  } = product;

  const hasDiscount = discountPercentage >= 1;
  const finalPrice = getFinalPrice(price, discountPercentage);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link to={`/products/${id}`} className="flex flex-1 flex-col">
        <div className="relative bg-gray-100">
          <img
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="aspect-square w-full object-contain transition group-hover:scale-105"
          />

          {hasDiscount && (
            <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
              -{Math.round(discountPercentage)}%
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="text-xs capitalize text-gray-500">
            {category.replace("-", " ")}
          </p>

          <h2 className="mt-1 line-clamp-2 font-medium">{title}</h2>

          <div className="mt-2 flex items-center gap-1 text-sm text-gray-600">
            <FaStar className="text-yellow-400" />
            <span>{rating.toFixed(1)}</span>
          </div>

          <div className="mt-auto pt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-indigo-600">
                {formatPrice(finalPrice)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(price)}
                </span>
              )}
            </div>

            {stock === 0 && (
              <p className="mt-1 text-xs font-medium text-red-500">
                Out of stock
              </p>
            )}
            {stock > 0 && stock < 10 && (
              <p className="mt-1 text-xs font-medium text-orange-500">
                Only {stock} left
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
export default ProductCard;
