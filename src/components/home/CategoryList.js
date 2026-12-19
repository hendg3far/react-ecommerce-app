import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { getCategories } from "../../api/productsApi";
import Spinner from "../ui/Spinner";
import ErrorMessage from "../ui/ErrorMessage";

function CategoryList() {
  const { data, loading, error } = useFetch(getCategories);

  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="font-condensed text-3xl font-bold">Shop by category</h2>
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
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {data.slice(0, 8).map((c) => (
            <Link
              key={c.slug}
              to={`/products?category=${c.slug}`}
              className="rounded-xl bg-white p-5 text-center font-medium shadow-sm transition hover:-translate-y-1 hover:text-indigo-600 hover:shadow-md"
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default CategoryList;
