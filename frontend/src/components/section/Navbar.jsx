import { useEffect, useState } from "react";
import { Receipt, User, LogOut } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import MobileRespn from "./MobileRespn";

const getAuthState = () =>
  Boolean(
    localStorage.getItem("user") ||
      localStorage.getItem("token") ||
      localStorage.getItem("id")
  );

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(getAuthState);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsLoggedIn(getAuthState());
  }, [location.pathname]);

  useEffect(() => {
    const syncAuth = () => setIsLoggedIn(getAuthState());
    window.addEventListener("storage", syncAuth);
    window.addEventListener("auth-change", syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("auth-change", syncAuth);
    };
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("id");
    window.dispatchEvent(new Event("auth-change"));
    setIsLoggedIn(false);
    toast.info("Signed out successfully.");
    navigate("/signIn", { replace: true });
  };

  // Active লিংকের জন্য কমন স্টাইল
  const navLinkStyle = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-[#0095FF] font-semibold"
        : "text-slate-600 hover:text-[#0095FF]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        {/* Desktop Navbar */}
        <div className="hidden md:flex justify-between items-center h-16">
          {/* Logo Part */}
          <Link to="/" className="flex items-center gap-x-2.5 group">
            <div className="p-2 bg-orange-50 rounded-xl group-hover:bg-orange-100 transition">
              <Receipt className="text-orange-500 w-5 h-5" />
            </div>
            <h4 className="text-xl tracking-tight text-slate-800">
              <span className="font-bold text-slate-900">Todo</span>List
            </h4>
          </Link>

          {/* Navigation Links */}
          <nav>
            <ul className="flex items-center gap-x-7">
              <li>
                <NavLink to="/" className={navLinkStyle}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={navLinkStyle}>
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/todo" className={navLinkStyle}>
                  Todo
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Auth & Profile Actions */}
          <div className="flex items-center gap-x-3">
            {isLoggedIn ? (
              <>
                {/* User Profile Badge */}
                <Link
                  to="/account"
                  title="MyAccount"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-sm font-medium transition"
                >
                  <User className="w-4 h-4 text-[#0095FF]" />
                  <span>Account</span>
                </Link>

                {/* Sign Out Button */}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-500 text-red-600 hover:text-white text-sm font-medium transition-all duration-200 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signIn"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-[#0095FF] hover:bg-slate-50 transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/signUp"
                  className="px-4 py-2 rounded-xl bg-[#0095FF] hover:bg-[#0081E0] text-white text-sm font-semibold shadow-sm transition active:scale-[0.98]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Responsive */}
        <div className="md:hidden py-3">
          <MobileRespn isLoggedIn={isLoggedIn} onSignOut={handleSignOut} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;