import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
import { logout } from "../../store/authSlice";
import { clearAuth, getCart } from "../../utils/storage";
import { replaceCart, selectCartCount } from "../../store/cartSlice";
import Logo from "../ui/Logo";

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

  const user = useSelector((state) => state.auth.user);
  const cartCount = useSelector(selectCartCount);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    dispatch(logout());
    dispatch(replaceCart(getCart(null)));
    setOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-white shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="font-condensed text-2xl font-bold text-indigo-600"
        >
          <Logo />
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
            className="relative rounded-md p-2 text-gray-700 transition hover:bg-gray-100"
            aria-label={`Cart, ${cartCount} items`}
          >
            <FiShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-md px-2 py-1 transition hover:bg-gray-100"
              >
                {user.image && (
                  <img
                    src={user.image}
                    alt=""
                    className="h-8 w-8 rounded-full bg-gray-100"
                  />
                )}
                <span className="text-sm font-medium">
                  Hi, {user.firstName || user.username}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 md:block"
            >
              Login
            </Link>
          )}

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
          {links.map((l) => (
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

          <li>
            {user ? (
              <>
                <NavLink
                  to="/profile"
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  Profile
                </NavLink>
                <p className="px-3 py-2 text-sm text-gray-500">
                  Signed in as {user.firstName || user.username}
                </p>
                <button
                  onClick={handleLogout}
                  className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-gray-100"
                >
                  Sign out
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                Login
              </NavLink>
            )}
          </li>
        </ul>
      )}
    </header>
  );
}

export default Navbar;
