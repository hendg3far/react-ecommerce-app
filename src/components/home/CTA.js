import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="rounded-2xl bg-gray-900 px-6 py-12 text-center text-white">
      <h2 className="font-condensed text-3xl font-bold">
        Ready to find your next favorite?
      </h2>
      <p className="mt-2 text-gray-300">
        Browse the full catalog and find something you'll love.
      </p>
      <Link
        to="/products"
        className="mt-6 inline-block rounded-md bg-indigo-600 px-6 py-3 font-medium transition hover:bg-indigo-500"
      >
        Shop all products
      </Link>
    </section>
  );
}

export default CTA;
