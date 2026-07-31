import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  UserCircle2,
  ChevronDown,
  ShoppingBasket,
} from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const menuRef = useRef<HTMLDivElement>(null);

  const user: any = {
    name: "Devesh Gupta",
    email: "devesh@example.com",
    isAdmin: true,
  };
  const firstLetter = user.name.charAt(0).toUpperCase();

  const { cartCount, setCartOpen } = {
    cartCount: 5,
    setCartOpen: (_data: boolean) => {},
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOption, setUserMenuOption] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOption(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <ShoppingBasket
            size={28}
            strokeWidth={2}
            className="text-green-700"
          />

          <h1 className="text-2xl font-medium tracking-tight text-zinc-800">
            Instacart
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          <button
            onClick={() => navigate("/")}
            className="text-[15px] font-medium text-zinc-600 hover:text-green-700 transition"
          >
            Home
          </button>

          <button
            onClick={() => navigate("/products")}
            className="text-[15px] font-medium text-zinc-600 hover:text-green-700 transition"
          >
            Products
          </button>

          <button
            onClick={() => navigate("/deals")}
            className="text-[15px] font-medium text-orange-500 hover:text-orange-600 transition"
          >
            Deals
          </button>
        </div>

        {/* Search */}
        <div className="hidden md:flex items-center w-[420px] h-11 bg-zinc-100 rounded-full px-5 focus-within:ring-2 focus-within:ring-green-600 transition">
          <Search size={18} className="text-zinc-500" />

          <input
            type="text"
            placeholder="Search for groceries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent ml-3 w-full outline-none text-[15px] placeholder:text-zinc-400"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative"
          >
            <ShoppingBasket
              size={26}
              className="text-zinc-700 hover:text-green-700 transition"
            />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-700 text-white text-xs flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* User */}
          <div
            ref={menuRef}
            className="relative"
          >
            <button
              onClick={() =>
                setUserMenuOption((prev) => !prev)
              }
              className="flex items-center gap-1"
            >
              <button
            onClick={() => setUserMenuOption((prev) => !prev)}
            className="flex items-center gap-2"
            >
            <div className="w-10 h-10 rounded-full bg-green-700 text-white flex items-center justify-center font-semibold text-lg shadow-sm">
                {firstLetter}
            </div>
            </button>

              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  userMenuOption ? "rotate-180" : ""
                }`}
              />
            </button>

            {userMenuOption && (
              <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-zinc-200 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.08)] overflow-hidden">
                <div className="px-5 py-4 border-b">
                  <h3 className="font-semibold text-zinc-800">
                    {user.name}
                  </h3>

                  <p className="text-sm text-zinc-500">
                    {user.email}
                  </p>
                </div>

                {user.isAdmin && (
                  <button
                    onClick={() => navigate("/admin")}
                    className="w-full text-left px-5 py-3 hover:bg-zinc-50 transition"
                  >
                    Admin Dashboard
                  </button>
                )}

                <button
                  onClick={() => navigate("/orders")}
                  className="w-full text-left px-5 py-3 hover:bg-zinc-50 transition"
                >
                  My Orders
                </button>

                <button
                  className="w-full text-left px-5 py-3 text-red-500 hover:bg-red-50 transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;