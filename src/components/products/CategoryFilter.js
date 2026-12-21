import useFetch from "../../hooks/useFetch";
import { getCategories } from "../../api/productsApi";

export default function CategoryFilter({ value, onChange }) {
  const { data: categories } = useFetch(getCategories);

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-md border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 sm:w-64"
    >
      <option value="">All categories</option>
      {categories?.map((c) => (
        <option key={c.slug} value={c.slug}>
          {c.name}
        </option>
      ))}
    </select>
  );
}
