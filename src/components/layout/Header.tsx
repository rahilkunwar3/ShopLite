import { Link, NavLink } from "react-router-dom";
import Container from "./Container";
import { LuStore, LuShoppingBag } from "react-icons/lu";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";

export default function Header() {
  const { cartCount, openCart } = useCart();
  const { user, logout } = useAuth();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors h-16 flex items-center border-b-2 ${
      isActive
        ? "text-blue-700 border-blue-700"
        : "text-gray-600 border-transparent hover:text-gray-900"
    }`;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16 gap-4">
          {/* 1. Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0"
          >
            <div className="bg-blue-700 text-white p-1.5 rounded-md flex items-center justify-center">
              <LuStore size={20} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              ShopLite
            </span>
          </Link>

          {/* 2. Center Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass}>
              Catalogue
            </NavLink>
            <NavLink to="/checkout" className={navLinkClass}>
              Checkout
            </NavLink>
          </nav>

          {/* 3. Right actions: Cart + Auth grouped together */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Cart Button */}
            <button
              onClick={openCart}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <LuShoppingBag size={18} className="text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Cart</span>
              <span className="bg-blue-700 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700 hidden lg:inline">
                  Hi, {user.name}
                </span>
                <button
                  onClick={logout}
                  className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-medium bg-blue-700 text-white px-3 py-1.5 rounded-md hover:bg-blue-800 transition-colors"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}
