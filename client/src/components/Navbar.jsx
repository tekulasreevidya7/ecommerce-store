import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const linkClasses =
    "text-sm font-medium text-ink/70 hover:text-rust-600 transition-colors";

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-display text-2xl tracking-tight text-ink">
            Shop<span className="text-rust-600">front</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            <Link to="/" className={linkClasses}>
              Home
            </Link>

            {isAuthenticated && (
              <Link to="/orders" className={linkClasses}>
                My Orders
              </Link>
            )}

            {isAdmin && (
              <Link to="/admin" className={linkClasses}>
                Admin
              </Link>
            )}

            <Link to="/cart" className={`${linkClasses} relative`}>
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-rust-600 text-paper text-[10px] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-ink/50">Hi, {user.name.split(" ")[0]}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium px-3 py-1.5 border border-ink/20 rounded-sm hover:bg-ink hover:text-paper transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-medium px-3 py-1.5 hover:text-rust-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-medium px-3 py-1.5 bg-ink text-paper rounded-sm hover:bg-rust-600 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-ink"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden flex flex-col gap-4 pb-5 pt-2 border-t border-sand">
            <Link to="/" className={linkClasses} onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link to="/cart" className={linkClasses} onClick={() => setMenuOpen(false)}>
              Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
            {isAuthenticated && (
              <Link to="/orders" className={linkClasses} onClick={() => setMenuOpen(false)}>
                My Orders
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" className={linkClasses} onClick={() => setMenuOpen(false)}>
                Admin
              </Link>
            )}
            {isAuthenticated ? (
              <button onClick={handleLogout} className={`${linkClasses} text-left`}>
                Logout ({user.name.split(" ")[0]})
              </button>
            ) : (
              <>
                <Link to="/login" className={linkClasses} onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className={linkClasses} onClick={() => setMenuOpen(false)}>
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
