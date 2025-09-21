import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

// Lightweight inline SVG icons (to avoid extra deps)
const Icon = {
  Search: (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  ShoppingBag: (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2l.01 4M18 2l-.01 4M3 7h18l-1 14H4L3 7z" />
      <path d="M16 11a4 4 0 0 1-8 0" />
    </svg>
  ),
  User: (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Menu: (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  X: (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const cartItems = useSelector((state) => state.cart?.items || []);
  const user = useSelector((state) => state.user?.user || null);

  // cartSlice uses `qty` per item
  const cartItemsCount = cartItems.reduce(
    (total, item) => total + (item.qty || 0),
    0
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-serif text-xl font-bold text-primary">
              TravelMate
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="items-center hidden gap-8 md:flex">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-body"
                }`
              }
            >
              All Products
            </NavLink>
            <NavLink
              to="/products?category=Backpacks"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-body"
                }`
              }
            >
              Backpacks
            </NavLink>
            <NavLink
              to="/products?category=Camping-Gear"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-body"
                }`
              }
            >
              Camping Gear
            </NavLink>
            <NavLink
              to="/products?category=Electronics"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-body"
                }`
              }
            >
              Electronics
            </NavLink>
            <NavLink
              to="/products?category=Camera-Accessories"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-body"
                }`
              }
            >
              Camera Accessories
            </NavLink>
          </nav>

          {/* Search Bar */}
          <div className="items-center flex-1 hidden max-w-md gap-4 mx-8 md:flex">
            <div className="relative flex-1">
              <Icon.Search className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
              <input
                type="search"
                placeholder="Search Travel Items..."
                className="w-full px-3 pl-10 text-sm bg-white border border-gray-300 rounded-md h-9 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-3 text-sm rounded-md text-body h-9 hover:bg-gray-100"
              >
                <Icon.User className="w-4 h-4" />
                <span className="hidden sm:inline">{user.name}</span>
              </Link>
            ) : (
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-2 px-3 text-sm rounded-md text-body h-9 hover:bg-gray-100"
              >
                <Icon.User className="w-4 h-4" />
                <span className="hidden sm:inline">Sign In</span>
              </Link>
            )}

            <Link
              to="/cart"
              className="relative inline-flex items-center px-3 text-sm rounded-md text-body h-9 hover:bg-gray-100"
            >
              <Icon.ShoppingBag className="w-4 h-4" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 h-5 min-w-[1.25rem] rounded-full bg-primary text-white text-xs grid place-items-center px-1">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md md:hidden h-9 w-9 hover:bg-gray-100"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <Icon.X className="w-5 h-5" />
              ) : (
                <Icon.Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="py-4 border-t md:hidden">
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Icon.Search className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="search"
                  placeholder="Search perfumes..."
                  className="w-full px-3 pl-10 text-sm bg-white border border-gray-300 rounded-md h-9 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <nav className="flex flex-col">
                <Link
                  to="/products"
                  className="py-2 text-sm font-medium transition-colors hover:text-primary"
                >
                  All Perfumes
                </Link>
                <Link
                  to="/products?category=women"
                  className="py-2 text-sm font-medium transition-colors hover:text-primary"
                >
                  Women
                </Link>
                <Link
                  to="/products?category=men"
                  className="py-2 text-sm font-medium transition-colors hover:text-primary"
                >
                  Men
                </Link>
                <Link
                  to="/products?category=unisex"
                  className="py-2 text-sm font-medium transition-colors hover:text-primary"
                >
                  Unisex
                </Link>
                <Link
                  to="/products?featured=true"
                  className="py-2 text-sm font-medium transition-colors hover:text-primary"
                >
                  Featured
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
