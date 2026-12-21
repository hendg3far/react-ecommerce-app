import { Link, useNavigate, useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import useFetch from "../hooks/useFetch";
import { getProductById } from "../api/productsApi";
import { formatPrice } from "../utils/formatPrice";
import { getFinalPrice } from "../utils/getFinalPrice";
import ImageGallery from "../components/products/ImageGallery";
import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import AddToCartButton from "../components/products/AddToCartButton";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: product,
    loading,
    error,
  } = useFetch(() => getProductById(id), [id]);

  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className="flex flex-col gap-4">
        <ErrorMessage message={error} />
        <Link
          to="/products"
          className="text-center text-sm font-medium text-indigo-600 hover:underline"
        >
          ← Back to products
        </Link>
      </div>
    );
  }

  if (!product) return null;

  const {
    title,
    description,
    category,
    brand,
    price,
    discountPercentage,
    rating,
    stock,
    thumbnail,
    images,
    reviews = [],
    warrantyInformation,
    shippingInformation,
    returnPolicy,
  } = product;

  const hasDiscount = discountPercentage >= 1;
  const finalPrice = getFinalPrice(price, discountPercentage);
  const gallery = images?.length ? images : [thumbnail];

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back
      </button>

      <div className="grid gap-8 md:grid-cols-2">
        <ImageGallery key={product.id} images={gallery} title={title} />

        <div>
          <p className="text-sm capitalize text-gray-500">
            {category.replace("-", " ")}
            {brand && ` · ${brand}`}
          </p>

          <h1 className="font-condensed mt-1 text-3xl font-bold sm:text-4xl">
            {title}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
            <FaStar className="text-yellow-400" />
            <span className="font-medium">{rating.toFixed(1)}</span>
            <span>({reviews.length} reviews)</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-indigo-600">
              {formatPrice(finalPrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(price)}
                </span>
                <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                  -{Math.round(discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p
            className={`mt-3 text-sm font-medium ${
              stock === 0
                ? "text-red-500"
                : stock < 10
                  ? "text-orange-500"
                  : "text-green-600"
            }`}
          >
            {stock === 0
              ? "Out of stock"
              : stock < 10
                ? `Only ${stock} left`
                : "In stock"}
          </p>

          <p className="mt-5 leading-relaxed text-gray-700">{description}</p>

          <AddToCartButton product={product} />

          <ul className="mt-5 space-y-1 text-sm text-gray-600">
            {warrantyInformation && <li>🛡️ {warrantyInformation}</li>}
            {shippingInformation && <li>🚚 {shippingInformation}</li>}
            {returnPolicy && <li>↩️ {returnPolicy}</li>}
          </ul>
        </div>
      </div>

      <section className="mt-12 border-t pt-8">
        <h2 className="font-condensed text-2xl font-bold">
          Customer reviews ({reviews.length})
        </h2>

        {reviews.length === 0 ? (
          <p className="mt-4 text-gray-500">No reviews yet.</p>
        ) : (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {reviews.map((r, i) => (
              <li key={i} className="rounded-lg bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{r.reviewerName}</p>
                  <span className="flex items-center gap-1 text-sm text-gray-600">
                    <FaStar className="text-yellow-400" /> {r.rating}
                  </span>
                </div>
                <p className="mt-1 text-gray-700">{r.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default ProductDetails;
