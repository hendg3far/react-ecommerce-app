import { Link, useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import {
  getProducts,
  searchProducts,
  getProductsByCategory,
} from "../api/productsApi";
import ProductCard from "../components/products/ProductCard";
import SearchBar from "../components/products/SearchBar";
import CategoryFilter from "../components/products/CategoryFilter";
import Pagination from "../components/ui/Pagination";
import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";

const LIMIT = 12;

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const skip = (page - 1) * LIMIT;

  const fetchProducts = () => {
    if (q) return searchProducts(q, { limit: LIMIT, skip });
    if (category)
      return getProductsByCategory(category, { limit: LIMIT, skip });
    return getProducts({ limit: LIMIT, skip });
  };

  const { data, loading, error } = useFetch(fetchProducts, [q, category, page]);

  const handleSearch = (term) => setSearchParams(term ? { q: term } : {});
  const handleCategory = (slug) =>
    setSearchParams(slug ? { category: slug } : {});

  const handlePageChange = (newPage) => {
    const params = {};
    if (q) params.q = q;
    else if (category) params.category = category;
    params.page = newPage;
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const title = q
    ? `Results for "${q}"`
    : category
      ? category.replace(/-/g, " ")
      : "All products";

  const isFiltered = q || category;

  return (
    <div>
      <h1 className="font-condensed mb-6 text-3xl font-bold capitalize">
        {title}
      </h1>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <SearchBar key={q} initialValue={q} onSearch={handleSearch} />
        <CategoryFilter value={category} onChange={handleCategory} />
      </div>

      {isFiltered && data && (
        <p className="mb-6 text-sm text-gray-500">
          {data.total} product(s) found.{" "}
          <Link to="/products" className="text-indigo-600 hover:underline">
            Clear filters
          </Link>
        </p>
      )}

      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}

      {!loading && data && data.products.length === 0 && (
        <p className="py-16 text-center text-gray-500">No products found.</p>
      )}

      {!loading && data && data.products.length > 0 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={Math.ceil(data.total / LIMIT)}
            onChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

export default Products;
