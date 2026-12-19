import { Link } from "react-router-dom";
import { getSortedProducts } from "../../api/productsApi";
import useFetch from "../../hooks/useFetch";
import ProductCard from "../products/ProductCard";
import ErrorMessage from "../ui/ErrorMessage";
import Spinner from "../ui/Spinner";

function FeaturedProducts({ title, sortBy, order, limit = 8 }) {
  const { data, loading, error } = useFetch(
    () => getSortedProducts({ sortBy, order, limit }),
    [sortBy, order, limit],
  );

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-condensed text-3xl font-bold">{title}</h2>
        <Link
          to="/products"
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          View all →
        </Link>
      </div>

      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}

      {data && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;
