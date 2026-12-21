import { useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchBar({ initialValue = "", onSearch }) {
  const [term, setTerm] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(term.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex-1">
      <FiSearch
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        size={20}
      />
      <input
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search by keyword (e.g. phone)"
        className="w-full rounded-md border border-gray-300 bg-white py-3 pl-10 pr-4 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200"
      />
    </form>
  );
}
