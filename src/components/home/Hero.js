import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

const suggestions = ["phone", "laptop", "perfume", "watch", "shoes"];

function Hero() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();

  const goSearch = (value) => {
    const q = value.trim();
    if (!q) return;
    navigate(`/products?q=${encodeURIComponent(q)}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    goSearch(term);
  };

  return (
    <section className="rounded-2xl bg-indigo-600 px-6 py-20 text-center text-white">
      <h1 className="font-condensed text-4xl font-bold sm:text-6xl">
        Everything you need, in one place
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
        Discover thousands of products across every category, at prices you'll
        love.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search by keyword (e.g. phone)"
            className="w-full rounded-md py-3 pl-10 pr-4 text-gray-800 outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-white px-6 py-3 font-medium text-indigo-600 transition hover:bg-indigo-50"
        >
          Search
        </button>
      </form>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="text-indigo-200">Popular:</span>
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => goSearch(s)}
            className="rounded-full bg-indigo-500 px-3 py-1 capitalize transition hover:bg-indigo-400"
          >
            {s}
          </button>
        ))}
      </div>

      <Link
        to="/products"
        className="mt-5 inline-block text-sm text-indigo-100 underline hover:text-white"
      >
        or shop all products
      </Link>
    </section>
  );
}

export default Hero;
