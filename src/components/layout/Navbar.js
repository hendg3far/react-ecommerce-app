import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
];

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-200"
  }`;

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-white shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="font-condensed text-2xl font-bold text-indigo-600"
        >
          ShopApp
        </Link>

        <ul className="hidden items-center gap-4 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass} end={l.to === "/"}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="rounded-md p-2 text-gray-700 transition hover:bg-gray-100"
            aria-label="Cart"
          >
            <FiShoppingCart size={22} />
          </Link>

          <Link
            to="/login"
            className="hidden rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 md:block"
          >
            Login
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 hover:bg-gray-100 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t px-4 py-3 md:hidden">
          {[...links, { to: "/login", label: "Login" }].map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={linkClass}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export default Navbar;
