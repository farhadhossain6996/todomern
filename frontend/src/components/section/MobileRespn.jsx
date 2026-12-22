import { useState } from "react";
import { Menu, X, Receipt, User, LogOut, Home, Info, CheckSquare } from "lucide-react";
import { Link, NavLink } from "react-router";

const MobileRespn = ({ isLoggedIn, onSignOut }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Active ও Normal লিংকের স্টাইল
  const mobileLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-50 text-[#0095FF] font-semibold"
        : "text-slate-700 hover:bg-slate-100 hover:text-[#0095FF]"
    }`;

  return (
    <div className="relative">
      {/* Top Bar: Logo & Hamburger Button */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-x-2.5"
        >
          <div className="p-1.5 bg-orange-50 rounded-xl">
            <Receipt className="text-orange-500 w-5 h-5" />
          </div>
          <h4 className="text-lg tracking-tight text-slate-800">
            <span className="font-bold text-slate-900">Todo</span>List
          </h4>
        </Link>

        {/* Hamburger / Close Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
          className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 active:scale-95 transition cursor-pointer"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="mt-3 p-4 bg-white border border-slate-200/90 rounded-2xl shadow-xl shadow-slate-200/50 space-y-3">
          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1">
            <NavLink to="/" onClick={closeMenu} className={mobileLinkStyle}>
              <Home className="w-4 h-4" />
              <span>Home</span>
            </NavLink>

            <NavLink to="/about" onClick={closeMenu} className={mobileLinkStyle}>
              <Info className="w-4 h-4" />
              <span>About Us</span>
            </NavLink>

            <NavLink to="/todo" onClick={closeMenu} className={mobileLinkStyle}>
              <CheckSquare className="w-4 h-4" />
              <span>Todo</span>
            </NavLink>
          </nav>

          {/* Divider */}
          <div className="border-t border-slate-100 pt-3">
            {isLoggedIn ? (
              <div className="flex flex-col gap-2">
                <Link
                  to="/account"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-sm font-medium transition"
                >
                  <User className="w-4 h-4 text-[#0095FF]" />
                  <span>Account</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    onSignOut?.();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-red-50 hover:bg-red-500 text-red-600 hover:text-white text-sm font-semibold transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/signIn"
                  onClick={closeMenu}
                  className="py-2.5 px-4 text-center rounded-xl border border-slate-300 text-slate-700 hover:border-[#0095FF] hover:text-[#0095FF] text-sm font-medium transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/signUp"
                  onClick={closeMenu}
                  className="py-2.5 px-4 text-center rounded-xl bg-[#0095FF] hover:bg-[#0081E0] text-white text-sm font-semibold shadow-sm transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileRespn;